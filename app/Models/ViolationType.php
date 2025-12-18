<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ViolationType extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'category',
        'first_offense_penalty',
        'second_offense_penalty',
        'third_offense_penalty',
    ];

    /**
     * Get the tickets for the violation type.
     */
    public function tickets()
    {
        return $this->hasMany(Ticket::class);
    }

    /**
     * Get the violations for the violation type.
     */
    public function violations()
    {
        return $this->hasMany(Violation::class);
    }
}
