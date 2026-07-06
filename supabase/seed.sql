-- 開発用: RLS を一時的に無効化
alter table public.todos disable row level security;

-- 開発用ユーザー（FK 制約を満たすため）
insert into auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  raw_app_meta_data,
  raw_user_meta_data,
  created_at,
  updated_at
)
values (
  '00000000-0000-0000-0000-000000000000',
  '11111111-1111-1111-1111-111111111111',
  'authenticated',
  'authenticated',
  'dev@example.com',
  crypt('password', gen_salt('bf')),
  now(),
  '{"provider": "email", "providers": ["email"]}',
  '{}',
  now(),
  now()
)
on conflict (id) do nothing;

insert into public.todos (title, completed, priority, user_id)
values
  ('牛乳を買う', false, 2, '11111111-1111-1111-1111-111111111111'),
  ('部屋の掃除をする', true, 1, '11111111-1111-1111-1111-111111111111'),
  ('TypeScriptの勉強', false, 3, '11111111-1111-1111-1111-111111111111'),
  ('洗濯物を干す', true, 1, '11111111-1111-1111-1111-111111111111'),
  ('週次報告書を提出する', false, 2, '11111111-1111-1111-1111-111111111111');

-- RLS を再有効化
alter table public.todos enable row level security;
