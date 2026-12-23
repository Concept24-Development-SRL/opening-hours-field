<?php

namespace Concept24\OpeningHoursField;

use Illuminate\Support\ServiceProvider;
use Laravel\Nova\Events\ServingNova;
use Laravel\Nova\Nova;

class FieldServiceProvider extends ServiceProvider
{
    public function boot()
    {
        Nova::serving(function (ServingNova $event) {
            Nova::script('opening-hours-field', __DIR__.'/../dist/js/field.js');
            //            Nova::style('nova-opening-hours-field', __DIR__ . '/../dist/css/field.css');
            Nova::translations(__DIR__.'/../resources/lang/'.app()->getLocale().'.json');
        });
    }

    public function register()
    {
        //
    }
}
