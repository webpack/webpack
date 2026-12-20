## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] comment[5,13|7,11|5,7]/* ;[14,15] name[16,17] ([17,18] )[18,19] ;[19,20] {[21,22] comment[23,31|25,29|23,25]/* ;[32,33] }[34,35] {[36,37] name[38,39] ([39,40] )[40,41] comment[42,46|44,46|42,44]// }[47,48] if[49,51] ([52,53] name[53,54] )[54,55] name[56,57] ([57,58] )[58,59] comment[60,64|62,64|60,62]// else[65,69] name[70,71] ([71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: EmptyStatement[14,15]
  body[2]: ExpressionStatement[16,20]
    expression: CallExpression[16,19]
      callee: Identifier[16,17] name="b"
  body[3]: BlockStatement[21,35]
    body: EmptyStatement[32,33]
  body[4]: BlockStatement[36,48]
    body: ExpressionStatement[38,41]
      expression: CallExpression[38,41]
        callee: Identifier[38,39] name="a"
  body[5]: IfStatement[49,73]
    test: Identifier[53,54] name="a"
    consequent: ExpressionStatement[56,59]
      expression: CallExpression[56,59]
        callee: Identifier[56,57] name="b"
    alternate: ExpressionStatement[70,73]
      expression: CallExpression[70,73]
        callee: Identifier[70,71] name="c"
```

## prints {"mode":"beautify"}: code

```
a();
b();
{}
{
  a();
}
if (a) b(); else c();
```

## prints {"mode":"minify"}: code

```
a();b();{}{a()}if(a)b();else c();
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a();/*! a */b();/*! b */a(),a?b():c();
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a();/*! a */b();/*! b */a();// x
if(a)b();// y
else c();
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a();/*! a */b();/*! b */a();// x
if(a)b();// y
else c();
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a();/*! a */b();/*! b */a();// x
if(a)b();// y
else c()

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a();/*! a */b();/*! b */a(),a?b():c();
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a();/*! a */b();/*! b */a(),a?b():c();
```

## prints {"mode":"copy"}: code

```
a(); /*! a */ ; b(); { /*! b */ ; } { a() // x
} if (a) b() // y
else c()
```
