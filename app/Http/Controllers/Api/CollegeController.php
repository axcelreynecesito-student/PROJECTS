<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\College;
use Illuminate\Http\JsonResponse;

class CollegeController extends Controller
{
    /**
     * Get all colleges.
     */
    public function index(): JsonResponse
    {
        // Load student count for each college
        $colleges = College::withCount('students')->get();

        return response()->json([
            'success' => true,
            'data' => $colleges,
        ]);
    }
}
