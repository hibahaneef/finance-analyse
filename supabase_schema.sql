/* 
  Run this SQL in your Supabase SQL Editor to create the necessary table.
*/

create table transactions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  amount numeric not null,
  type text not null check (type in ('income', 'expense')),
  category text default 'Others',
  date timestamp with time zone not null,
  note text
);

/* Optional: Enable Row Level Security (RLS) if you want public access for now 
   or strict user access later. For this MVP we will allow public read/write 
   IF you want it to work without auth immediately, otherwise we need Auth.
   
   Since we don't have Auth implemented in the React app yet, we might need 
   to allow anon access or just standard insert/select for now if RLS is off.
   
   Better safety:
*/
alter table transactions enable row level security;

create policy "Allow public read-write"
on transactions
for all
using (true)
with check (true);
