-- Create a table for books
create table books (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  author text not null,
  isbn text,
  available boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table books enable row level security;

-- Create policies for books
create policy "Public books are viewable by everyone"
  on books for select
  using ( true );

create policy "Authenticated users can insert books"
  on books for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update books"
  on books for update
  using ( auth.role() = 'authenticated' );

create policy "Authenticated users can delete books"
  on books for delete
  using ( auth.role() = 'authenticated' );

-- Create a table for loans
create table loans (
  id uuid default uuid_generate_v4() primary key,
  book_id uuid references books not null,
  user_id uuid references auth.users not null,
  loan_date timestamp with time zone default timezone('utc'::text, now()) not null,
  return_date timestamp with time zone
);

-- Enable RLS
alter table loans enable row level security;

-- Create policies for loans
create policy "Users can view their own loans"
  on loans for select
  using ( auth.uid() = user_id );

create policy "Authenticated users can create loans"
  on loans for insert
  with check ( auth.role() = 'authenticated' );

create policy "Authenticated users can update their own loans"
  on loans for update
  using ( auth.uid() = user_id );
