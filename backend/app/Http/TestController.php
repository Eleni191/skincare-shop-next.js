<?php

function index()
{
    return response()->json([
        'message' => 'Hello from Skinova Backend!',
        'status' => 'success'
    ]);
}