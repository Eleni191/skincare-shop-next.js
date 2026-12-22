<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class QuizController extends Controller
{
    private const SKIN_TYPES = ['oily', 'dry', 'combination', 'normal', 'sensitive'];

    // Tie-break priority: earlier wins
    private const TIE_BREAK_ORDER = ['sensitive', 'oily', 'dry', 'combination', 'normal'];

    /**
     * GET /api/v1/quiz/questions
     */
    public function questions(): JsonResponse
    {
        return response()->json([
            'questions' => [
                [
                    'key' => 'midday_feel',
                    'text' => 'How does your skin usually look and feel by midday?',
                    'options' => [
                        ['label' => 'Shiny all over', 'value' => 'oily'],
                        ['label' => 'Dry, tight, or flaky', 'value' => 'dry'],
                        ['label' => 'Oily in some areas and dry in others', 'value' => 'combination'],
                        ['label' => 'Comfortable and balanced', 'value' => 'normal'],
                        ['label' => 'Easily irritated or red', 'value' => 'sensitive'],
                    ],
                ],
                [
                    'key' => 'after_wash',
                    'text' => 'After washing your face, how does it feel?',
                    'options' => [
                        ['label' => 'Tight and dry', 'value' => 'dry'],
                        ['label' => 'Comfortable', 'value' => 'normal'],
                        ['label' => 'Oily again quickly', 'value' => 'oily'],
                        ['label' => 'Some areas oily, some dry', 'value' => 'combination'],
                        ['label' => 'Stings or turns red', 'value' => 'sensitive'],
                    ],
                ],
                [
                    'key' => 'shine_frequency',
                    'text' => 'How does your skin change when the weather gets hot?',
                    'options' => [
                        ['label' => 'Becomes very shiny and oily', 'value' => 'oily'],
                        ['label' => 'Turns oily in some areas and dry in others', 'value' => 'combination'],
                        ['label' => 'Feels even drier and tighter', 'value' => 'dry'],
                        ['label' => 'Feels mostly fine', 'value' => 'normal'],
                    ],
                ],
                [
                    'key' => 'flaky_patches',
                    'text' => 'How does your skin feel on most days?',
                    'options' => [
                        ['label' => 'Dry or flaky patches', 'value' => 'dry'],
                        ['label' => 'Oily in some areas, dry in others', 'value' => 'combination'],
                        ['label' => 'Smooth and balanced', 'value' => 'normal'],
                        ['label' => 'Oily all over', 'value' => 'oily'],
                    ],
                ],
                [
                    'key' => 'reaction_to_products',
                    'text' => 'How does your skin react to new products?',
                    'options' => [
                        ['label' => 'Often irritated or red', 'value' => 'sensitive'],
                        ['label' => 'Sometimes', 'value' => 'combination'],
                        ['label' => 'Rarely', 'value' => 'normal'],
                        ['label' => 'Almost never', 'value' => 'oily'],
                    ],
                ],
                [
                    'key' => 'pore_visibility',
                    'text' => 'How visible are your pores?',
                    'options' => [
                        ['label' => 'Large all over', 'value' => 'oily'],
                        ['label' => 'Large in some areas only', 'value' => 'combination'],
                        ['label' => 'Small', 'value' => 'dry'],
                        ['label' => "I don't notice them", 'value' => 'normal'],
                    ],
                ],
            ],
        ]);
    }

    /**
     * POST /api/v1/quiz/submit
     * Body (flat): { "midday_feel": "oily", "after_wash": "dry", ... }
     */
    public function submit(Request $request): JsonResponse
    {
        $request->validate([
            '*' => ['string', 'in:' . implode(',', self::SKIN_TYPES)],
        ]);

        $answers = $request->all();

        $totals = array_fill_keys(self::SKIN_TYPES, 0);

        foreach ($answers as $answer) {
            if (isset($totals[$answer])) {
                $totals[$answer]++;
            }
        }

        $winner = self::TIE_BREAK_ORDER[0];
        $bestScore = -1;
        foreach (self::TIE_BREAK_ORDER as $type) {
            if ($totals[$type] > $bestScore) {
                $bestScore = $totals[$type];
                $winner = $type;
            }
        }

        return response()->json([
            'skin_type' => $winner,
            'totals' => $totals,
        ]);
    }
}