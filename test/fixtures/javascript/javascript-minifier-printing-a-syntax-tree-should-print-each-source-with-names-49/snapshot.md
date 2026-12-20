## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] comment[13,21|15,19|13,15]/* ([22,23] name[23,24] in[25,27] name[28,29] )[29,30] ;[30,31] ;[31,32] )[32,33] break[34,39] ;[39,40] name[41,42] =[43,44] !/~[45,46] comment[46,54|48,52|46,48]/* ++/--[54,56] name[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ForStatement[0,40]
    init: VariableDeclaration[5,30] kind="var"
      declarations: VariableDeclarator[9,30]
        id: Identifier[9,10] name="i"
        init: BinaryExpression[23,29] operator="in"
          left: Identifier[23,24] name="a"
          right: Identifier[28,29] name="b"
    body: BreakStatement[34,40]
  body[1]: ExpressionStatement[41,57]
    expression: AssignmentExpression[41,57] operator="="
      left: Identifier[41,42] name="x"
      right: UnaryExpression[45,57] prefix operator="!"
        argument: UpdateExpression[54,57] prefix operator="--"
          argument: Identifier[56,57] name="y"
```

## prints {"mode":"beautify"}: code

```
for (var i = (a in b); ;) break;
x = !--y;
```

## prints {"mode":"minify"}: code

```
for(var i=(a in b);;)break;x=!--y;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(var i=(/*! a */a in b);;)break;x=!/*! b */--y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(var i=(/*! a */a in b);;)break;x=!/*! b */--y;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(var i=(/*! a */a in b);;)break;x=!/*! b */--y;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(var i=(/*! a */a in b);;)break
x=!/*! b */--y

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(var i=(/*! a */a in b);;)break;x=!/*! b */--y;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(var i=(/*! a */a in b);;)break;x=!/*! b */--y;
```

## prints {"mode":"copy"}: code

```
for (var i = /*! a */ (a in b);;) break; x = !/*! b */--y
```
