create table public.todos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  completed boolean not null default false,
  created_at timestamptz not null default now(),
  user_id uuid not null references auth.users (id) on delete cascade
);

alter table public.todos enable row level security;

create policy "Users can view their own todos"
  on public.todos
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own todos"
  on public.todos
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own todos"
  on public.todos
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own todos"
  on public.todos
  for delete
  to authenticated
  using (auth.uid() = user_id);
