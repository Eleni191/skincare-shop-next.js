<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    


    public function submit(Request $request): JsonResponse
    {
      $SKIN_TYPES = ['oily', 'dry', 'combination', 'normal', 'sensitive'];

     $ORDER = ['sensitive', 'oily', 'dry', 'combination', 'normal'];
        $answers = $request->all();

        $totals = array_fill_keys(SKIN_TYPES, 0);

        foreach ($answers as $answer) {
    $totals[$answer]++;
}

        $top = $ORDER[0];
        $bestScore = -1;
        foreach ($ORDER as $type) {
            if ($totals[$type] > $bestScore) {
                $bestScore = $totals[$type];
                $top = $type;
            }
        }

        return response()->json([
            'skin_type' => $top,
        ]);
    }
}