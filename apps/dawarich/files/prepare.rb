# The admin's account, on the first deploy only. It closes Dawarich's own setup page.
unless User.setup_complete?
  User.create!(email: ENV.fetch("ADMIN_EMAIL"), password: ENV.fetch("ADMIN_PASSWORD"), admin: true)
  User.mark_setup_complete!
end

# A deploy that restarts the database cuts off an import, and Dawarich doesn't
# pick it up again. Running it twice is safe: points it already has are skipped.
Import.processing.find_each do |import|
  Users::DataLock.with_exclusive(import.user_id) { Import::ProcessJob.perform_later(import.id) }
rescue Users::DataLock::Busy
  # It is still running, and the worker puts it back in the queue when it stops.
end
