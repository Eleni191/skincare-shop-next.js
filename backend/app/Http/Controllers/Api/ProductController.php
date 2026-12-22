<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $skinType    = $request->query('skin_type');
        $concern     = $request->query('concern');
        $productType = $request->query('product_type');
        $search      = $request->query('search');

        $products = $this->products();

        // Filter by skin type
        if ($skinType && in_array($skinType, ['oily', 'dry', 'combination', 'normal', 'sensitive'], true)) {
            $products = array_values(array_filter($products, function ($product) use ($skinType) {
                return in_array($skinType, $product['skin_types'], true);
            }));
        }

        // Filter by multiple concerns (comma-separated)
        if ($concern) {
            $concernList = array_filter(explode(',', $concern));
            $validConcerns = ['acne', 'aging', 'dryness', 'pigmentation', 'sensitivity', 'dullness'];
            $concernList = array_values(array_intersect($concernList, $validConcerns));

            if (count($concernList) > 0) {
                $products = array_values(array_filter($products, function ($product) use ($concernList) {
                    return count(array_intersect($concernList, $product['concerns'])) > 0;
                }));
            }
        }

        // Filter by multiple product types (comma-separated)
        if ($productType) {
            $typeList = array_filter(explode(',', $productType));
            $validTypes = ['cleanser', 'serum', 'moisturizer', 'sunscreen', 'toner', 'essence'];
            $typeList = array_values(array_intersect($typeList, $validTypes));

            if (count($typeList) > 0) {
                $products = array_values(array_filter($products, function ($product) use ($typeList) {
                    return in_array($product['product_type'] ?? '', $typeList, true);
                }));
            }
        }

        // Filter by search term (name or brand, case-insensitive)
        if ($search && trim($search) !== '') {
            $term = mb_strtolower(trim($search));
            $products = array_values(array_filter($products, function ($product) use ($term) {
                $name = mb_strtolower($product['name'] ?? '');
                $brand = mb_strtolower($product['brand'] ?? '');
                return str_contains($name, $term) || str_contains($brand, $term);
            }));
        }

        $cleanProducts = array_map(function ($product) {
            unset($product['skin_types'], $product['concerns']);
            return $product;
        }, $products);

        return response()->json([
            'products' => $cleanProducts,
            'skin_type_filter' => $skinType,
            'concern_filter' => $concern,
            'product_type_filter' => $productType,
            'search' => $search,
        ]);
    }

    private function products(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Cerave Hydrating Cleanser',
                'brand' => 'CeraVe',
                'description' => 'Gentle daily cleanser',
                'price' => 4000,
                'image' => '/images/cerave.jpg',
                'product_type' => 'cleanser',
                'skin_types' => ['dry', 'normal', 'sensitive'],
                'concerns' => ['dryness', 'sensitivity'],
            ],
            [
                'id' => 2,
                'name' => 'Dr. Rashel Vitamin C Serum',
                'brand' => 'Dr. Rashel',
                'description' => 'Brightening & Anti-Aging Face vitamin C',
                'price' => 3200,
                'image' => '/images/dr.jpg',
                'product_type' => 'serum',
                'skin_types' => ['oily', 'combination', 'normal'],
                'concerns' => ['pigmentation', 'dullness', 'aging'],
            ],
            [
                'id' => 3,
                'name' => 'Neutrogena Hydro Boost Water Gel',
                'brand' => 'Neutrogena',
                'description' => 'Refreshing water gel hydration.',
                'price' => 3800,
                'image' => '/images/ne.jpg',
                'product_type' => 'moisturizer',
                'skin_types' => ['oily', 'combination', 'normal'],
                'concerns' => ['dryness', 'dullness'],
            ],
            [
                'id' => 4,
                'name' => 'Cetaphil Moisturizing Lotion',
                'brand' => 'Cetaphil',
                'description' => 'Lightweight daily hydration.',
                'price' => 4400,
                'image' => '/images/ce.jpg',
                'product_type' => 'moisturizer',
                'skin_types' => ['dry', 'sensitive', 'normal'],
                'concerns' => ['dryness', 'sensitivity'],
            ],
            [
                'id' => 5,
                'name' => 'Aveeno Daily Moisturizing Lotion',
                'brand' => 'Aveeno',
                'description' => 'Light daily hydration for soft, smooth skin.',
                'price' => 3200,
                'image' => '/images/ave.jpg',
                'product_type' => 'moisturizer',
                'skin_types' => ['dry', 'sensitive', 'normal'],
                'concerns' => ['dryness', 'sensitivity', 'aging'],
            ],
            [
                'id' => 6,
                'name' => 'La Roche-Posay Effaclar Purifying Foaming Gel',
                'brand' => 'La Roche-Posay',
                'description' => 'Purifying cleanser for oily and acne-prone skin.',
                'price' => 4500,
                'image' => '/images/laroche.png',
                'product_type' => 'cleanser',
                'skin_types' => ['oily', 'combination'],
                'concerns' => ['acne', 'dullness'],
            ],
            [
                'id' => 7,
                'name' => 'The Ordinary Salicylic Acid 2% Solution',
                'brand' => 'The Ordinary',
                'description' => 'Targets blemishes and unclogs pores.',
                'price' => 2800,
                'image' => '/images/ord.png',
                'product_type' => 'serum',
                'skin_types' => ['oily'],
                'concerns' => ['dullness'],
            ],
            [
                'id' => 8,
                'name' => 'Paula’s Choice 2% BHA Liquid Exfoliant',
                'brand' => 'Paula’s Choice',
                'description' => 'Gentle exfoliant for clear, smooth skin.',
                'price' => 5200,
                'image' => '/images/ne.jpg',
                'product_type' => 'toner',
                'skin_types' => ['oily', 'combination', 'normal'],
                'concerns' => ['acne', 'pigmentation'],
            ],
            [
                'id' => 9,
                'name' => 'COSRX Advanced Snail 96 Mucin Power Essence',
                'brand' => 'COSRX',
                'description' => 'Hydrating essence that soothes and repairs skin.',
                'price' => 2400,
                'image' => '/images/essence.png',
                'product_type' => 'essence',
                'skin_types' => ['normal', 'dry', 'sensitive'],
                'concerns' => ['sensitivity', 'dryness'],
            ],
            [
                'id' => 10,
                'name' => 'Olay Regenerist Micro-Sculpting Cream',
                'brand' => 'Olay',
                'description' => 'Anti-aging moisturizer with hyaluronic acid.',
                'price' => 6000,
                'image' => '/images/olay.png',
                'product_type' => 'moisturizer',
                'skin_types' => ['normal', 'dry'],
                'concerns' => ['aging'],
            ],
            [
                'id' => 11,
                'name' => 'Simple Refreshing Facial Wash',
                'brand' => 'Simple',
                'description' => 'Fragrance-free cleanser for sensitive skin.',
                'price' => 2200,
                'image' => '/images/simple.png',
                'product_type' => 'cleanser',
                'skin_types' => ['sensitive', 'normal'],
                'concerns' => ['sensitivity'],
            ],
            [
                'id' => 12,
                'name' => 'Beauty of Joseon Relief Sun SPF50+',
                'brand' => 'Beauty of Joseon',
                'description' => 'Lightweight daily sunscreen with rice and probiotics.',
                'price' => 4500,
                'image' => '/images/spf.png',
                'product_type' => 'sunscreen',
                'skin_types' => ['normal', 'dry', 'sensitive', 'combination'],
                'concerns' => ['pigmentation', 'aging', 'dryness'],
            ],
            [
                'id' => 13,
                'name' => 'Differin Daily Cleanser',
                'brand' => 'Differin',
                'description' => 'Gentle daily cleanser for acne-prone skin',
                'price' => 3600,
                'image' => '/images/diff.png',
                'product_type' => 'cleanser',
                'skin_types' => ['oily', 'combination'],
                'concerns' => ['acne'],
            ],
            [
                'id' => 14,
                'name' => 'Supergoop! Unseen Sunscreen SPF 40',
                'brand' => 'Supergoop!',
                'description' => 'Weightless, invisible gel sunscreen with a primer finish.',
                'price' => 5200,
                'image' => '/images/supergoop.png',
                'product_type' => 'sunscreen',
                'skin_types' => ['oily', 'combination', 'normal'],
                'concerns' => ['aging', 'dullness'],
            ],
            [
                'id' => 15,
                'name' => 'La Roche-Posay Anthelios UVMune 400 SPF50+',
                'brand' => 'La Roche-Posay',
                'description' => 'High-protection fluid sunscreen for sensitive skin.',
                'price' => 4800,
                'image' => '/images/anthelios.png',
                'product_type' => 'sunscreen',
                'skin_types' => ['dry', 'sensitive', 'normal'],
                'concerns' => ['pigmentation', 'aging', 'sensitivity'],
            ],
        ];
    }
}