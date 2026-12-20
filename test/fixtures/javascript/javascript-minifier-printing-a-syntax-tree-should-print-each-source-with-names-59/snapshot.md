## tokenizes: tokens

```
([0,1] name[1,2] ?.[2,4] name[4,5] )[5,6] .[6,7] name[7,8] ;[8,9] ([10,11] name[11,12] ?.[12,14] name[14,15] )[15,16] ([16,17] )[17,18] ;[18,19] name[20,21] ?.[21,23] name[23,24] .[24,25] name[25,26] ;[26,27] name[28,29] ?.[29,31] ([31,32] )[32,33] ;[33,34] name[35,36] ?.[36,38] name[38,39] ([39,40] )[40,41] ;[41,42] new[43,46] ([47,48] name[48,49] .[49,50] name[50,51] ([51,52] )[52,53] )[53,54] ;[54,55] new[56,59] ([60,61] name[61,62] ([62,63] )[63,64] .[64,65] name[65,66] )[66,67] ;[67,68] new[69,72] name[73,74] .[74,75] name[75,76] ([76,77] )[77,78] ;[78,79] new[80,83] ([84,85] name[85,86] ([86,87] )[87,88] )[88,89] ;[89,90] ([91,92] new[92,95] name[96,97] )[97,98] .[98,99] name[99,100] ;[100,101] ([102,103] new[103,106] name[107,108] )[108,109] ([109,110] )[110,111] ;[111,112] ([113,114] new[114,117] name[118,119] )[119,120] `[120,121] template[121,122] `[122,123] ;[123,124] new[125,128] name[129,130] `[130,131] template[131,132] `[132,133] ;[133,134] new[135,138] ([139,140] name[140,141] `[141,142] template[142,143] `[143,144] )[144,145] ;[145,146] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: MemberExpression[0,8]
      object: ChainExpression[1,5]
        expression: MemberExpression[1,5] optional
          object: Identifier[1,2] name="a"
          property: Identifier[4,5] name="b"
      property: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,19]
    expression: CallExpression[10,18]
      callee: ChainExpression[11,15]
        expression: MemberExpression[11,15] optional
          object: Identifier[11,12] name="a"
          property: Identifier[14,15] name="b"
  body[2]: ExpressionStatement[20,27]
    expression: ChainExpression[20,26]
      expression: MemberExpression[20,26]
        object: MemberExpression[20,24] optional
          object: Identifier[20,21] name="a"
          property: Identifier[23,24] name="b"
        property: Identifier[25,26] name="c"
  body[3]: ExpressionStatement[28,34]
    expression: ChainExpression[28,33]
      expression: CallExpression[28,33] optional
        callee: Identifier[28,29] name="a"
  body[4]: ExpressionStatement[35,42]
    expression: ChainExpression[35,41]
      expression: CallExpression[35,41]
        callee: MemberExpression[35,39] optional
          object: Identifier[35,36] name="a"
          property: Identifier[38,39] name="b"
  body[5]: ExpressionStatement[43,55]
    expression: NewExpression[43,54]
      callee: CallExpression[48,53]
        callee: MemberExpression[48,51]
          object: Identifier[48,49] name="a"
          property: Identifier[50,51] name="b"
  body[6]: ExpressionStatement[56,68]
    expression: NewExpression[56,67]
      callee: MemberExpression[61,66]
        object: CallExpression[61,64]
          callee: Identifier[61,62] name="a"
        property: Identifier[65,66] name="b"
  body[7]: ExpressionStatement[69,79]
    expression: NewExpression[69,78]
      callee: MemberExpression[73,76]
        object: Identifier[73,74] name="a"
        property: Identifier[75,76] name="b"
  body[8]: ExpressionStatement[80,90]
    expression: NewExpression[80,89]
      callee: CallExpression[85,88]
        callee: Identifier[85,86] name="a"
  body[9]: ExpressionStatement[91,101]
    expression: MemberExpression[91,100]
      object: NewExpression[92,97]
        callee: Identifier[96,97] name="A"
      property: Identifier[99,100] name="b"
  body[10]: ExpressionStatement[102,112]
    expression: CallExpression[102,111]
      callee: NewExpression[103,108]
        callee: Identifier[107,108] name="A"
  body[11]: ExpressionStatement[113,124]
    expression: TaggedTemplateExpression[113,123]
      tag: NewExpression[114,119]
        callee: Identifier[118,119] name="A"
      quasi: TemplateLiteral[120,123]
        quasis: TemplateElement[121,122] value={"raw":"x","cooked":"x"} tail
  body[12]: ExpressionStatement[125,134]
    expression: NewExpression[125,133]
      callee: TaggedTemplateExpression[129,133]
        tag: Identifier[129,130] name="A"
        quasi: TemplateLiteral[130,133]
          quasis: TemplateElement[131,132] value={"raw":"x","cooked":"x"} tail
  body[13]: ExpressionStatement[135,146]
    expression: NewExpression[135,145]
      callee: TaggedTemplateExpression[140,144]
        tag: Identifier[140,141] name="a"
        quasi: TemplateLiteral[141,144]
          quasis: TemplateElement[142,143] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
(a?.b).c;
(a?.b)();
a?.b.c;
a?.();
a?.b();
new (a.b())();
new (a().b)();
new a.b();
new (a())();
(new A()).b;
(new A())();
(new A())`x`;
new (A`x`)();
new (a`x`)();
```

## prints {"mode":"minify"}: code

```
(a?.b).c;(a?.b)();a?.b.c;a?.();a?.b();new(a.b());new(a().b);new a.b;new(a());(new A).b;(new A)();(new A)`x`;new(A`x`);new(a`x`);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(a?.b).c,(a?.b)(),a?.b.c,a?.(),a?.b(),new(a.b()),new(a().b),new a.b,new(a()),(new A).b,(new A)(),(new A)`x`,new(A`x`),new(a`x`);
```

## prints {"mode":"copy"}: code

```
(a?.b).c; (a?.b)(); a?.b.c; a?.(); a?.b(); new (a.b()); new (a().b); new a.b(); new (a()); (new A).b; (new A)(); (new A)`x`; new A`x`; new (a`x`);
```
