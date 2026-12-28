pure(0 | a() ? b() : c());
pure(4294967296 | a() ? b() : c());
pure(-0 | a() ? b() : c());
pure(a() | 1 ? b() : c());
pure(-2147483648 | a() ? b() : c());
pure((1 | a()) && b());
pure((1 | a()) || c());
pure(1 | a() ? b() : /* kept branch */ c());
