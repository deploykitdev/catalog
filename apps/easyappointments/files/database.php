<?php defined('BASEPATH') or exit('No direct script access allowed');

/*
| -------------------------------------------------------------------
| DATABASE CONNECTIVITY SETTINGS
| -------------------------------------------------------------------
| This is the stock Easy!Appointments database configuration, with one
| change: the port is read from the DB_PORT environment variable. The
| app image only knows the database host, but deploykit runs MySQL on a
| non-standard port, which has to be passed in as well.
*/

$active_group = 'default';
$query_builder = true;

$db['default']['hostname'] = Config::DB_HOST;
$db['default']['port'] = (int) (getenv('DB_PORT') ?: 3306);
$db['default']['username'] = Config::DB_USERNAME;
$db['default']['password'] = Config::DB_PASSWORD;
$db['default']['database'] = Config::DB_NAME;
$db['default']['dbdriver'] = 'mysqli';
$db['default']['dbprefix'] = 'ea_';
$db['default']['pconnect'] = false;
$db['default']['db_debug'] = false;
$db['default']['cache_on'] = false;
$db['default']['cachedir'] = '';
$db['default']['char_set'] = 'utf8mb4';
$db['default']['dbcollat'] = 'utf8mb4_unicode_ci';
$db['default']['swap_pre'] = '';
$db['default']['autoinit'] = true;
$db['default']['stricton'] = false;

/* End of file database.php */
/* Location: ./application/config/database.php */
