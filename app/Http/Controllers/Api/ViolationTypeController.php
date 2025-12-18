<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ViolationType;
use Illuminate\Http\JsonResponse;

class ViolationTypeController extends Controller
{
    /**
     * Get all violation types.
     */
    public function index(): JsonResponse
    {
        $violations = ViolationType::all();

        return response()->json([
            'success' => true,
            'data' => $violations,
        ]);
    }
}
