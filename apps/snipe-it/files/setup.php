<?php

// Does what Snipe-IT's setup page does, which is open to whoever finds it first.
// It runs on every deploy: the first time it makes the admin, later it only updates the database.

use App\Models\Setting;
use App\Models\User;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Console\Output\ConsoleOutput;

// Snipe-IT starts with a time zone it doesn't know, and then fails here and there.
if (! @date_default_timezone_set(getenv('APP_TIMEZONE'))) {
    throw new Exception('There is no time zone called '.getenv('APP_TIMEZONE').'.');
}

chdir('/var/www/html');
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

function artisan(string $command, array $options): void
{
    if (Artisan::call($command, $options, new ConsoleOutput) !== 0) {
        throw new Exception("$command failed.");
    }
}

artisan('migrate', ['--force' => true]);

// The keys that sign API tokens.
if (! file_exists(storage_path('oauth-private.key')) || ! file_exists(storage_path('oauth-public.key'))) {
    artisan('passport:keys', []);
    artisan('passport:client', ['--personal' => true, '--name' => 'Snipe-IT', '--no-interaction' => true]);
}

if (Setting::setupCompleted()) {
    exit(0);
}

$admin = new User;
$admin->first_name = 'Admin';
$admin->last_name = 'Admin';
$admin->username = 'admin';
$admin->email = getenv('ADMIN_EMAIL');
$admin->password = bcrypt(getenv('ADMIN_PASSWORD'));
$admin->permissions = json_encode(['superuser' => 1]);
$admin->activated = 1;

// The setup page's own defaults. All of them can be changed under Settings.
$settings = new Setting;
$settings->site_name = 'Snipe-IT';
$settings->alert_email = getenv('ADMIN_EMAIL');
$settings->alerts_enabled = 1;
$settings->pwd_secure_min = 10;
$settings->brand = 1;
$settings->link_light_color = '#296282';
$settings->link_dark_color = '#296282';
$settings->nav_link_color = '#FFFFFF';
$settings->locale = 'en-US';
$settings->default_currency = 'USD';
$settings->next_auto_tag_base = 1;
$settings->auto_increment_assets = 0;
$settings->zerofill_count = 5;
$settings->full_multiple_companies_support = 0;
$settings->created_by = 1;

DB::transaction(function () use ($admin, $settings) {
    if (! $admin->save() || ! $settings->save()) {
        throw new Exception('Could not make the admin: '.$admin->getErrors().$settings->getErrors());
    }
});

echo "Made the admin's account.\n";
