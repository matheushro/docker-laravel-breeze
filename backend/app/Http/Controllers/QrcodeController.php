<?php

namespace App\Http\Controllers;

use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Writer\PngWriter;

class QrcodeController extends Controller
{
    public function create(string $code)
    {
        try {
            $result = (new Builder(
                writer: new PngWriter(),
                data: $code,
                size: 500,
                margin: 10,
            ))->build();

            return response($result->getString(), 200)
                ->header('Content-Type', $result->getMimeType());
        } catch (\Throwable $th) {
            return response($th->getMessage(), 500)
                ->header('Content-Type', 'text/plain');
        }
    }
}
