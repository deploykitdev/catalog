<?php

// Makes the first account, so that nobody has to register and the page for it can stay closed.
// It runs on every deploy: the first time it makes the account, later it only updates the database.

use HiEvents\DomainObjects\Enums\Role;
use HiEvents\Models\User;
use HiEvents\Services\Application\Handlers\Account\CreateAccountHandler;
use HiEvents\Services\Application\Handlers\Account\DTO\CreateAccountDTO;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Symfony\Component\Console\Output\ConsoleOutput;

chdir('/app/backend');
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

if (Artisan::call('migrate', ['--force' => true], new ConsoleOutput) !== 0) {
    throw new Exception('The migrations failed.');
}

if (User::withTrashed()->exists()) {
    exit(0);
}

config(['app.disable_registration' => false]);

DB::transaction(function () use ($app) {
    $account = $app->make(CreateAccountHandler::class)->handle(new CreateAccountDTO(
        email: getenv('ADMIN_EMAIL'),
        password: getenv('ADMIN_PASSWORD'),
        first_name: 'Admin',
        locale: 'en',
        timezone: 'UTC',
        email_verified: true,
    ));

    // What "artisan user:make-superadmin" does: it opens the admin area, for the whole installation.
    DB::table('account_users')->where('account_id', $account->getId())->update(['role' => Role::SUPERADMIN->name]);
});

echo "Made the first account.\n";
