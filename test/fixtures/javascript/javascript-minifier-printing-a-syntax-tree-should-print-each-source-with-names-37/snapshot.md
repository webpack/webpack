## tokenizes: tokens

```
name[0,1] =[2,3] comment[4,17|6,15|4,6]/* name[18,19] ([19,20] )[20,21] ;[21,22] name[23,24] =[25,26] ([27,28] comment[28,35|30,33|28,30]/* ([36,37] name[37,38] ,[38,39] name[40,41] )[41,42] comment[43,50|45,48|43,45]/* )[50,51] ;[51,52] name[53,54] =[55,56] ([57,58] comment[58,65|60,63|58,60]/* name[66,67] )[67,68] comment[69,76|71,74|69,71]/* ([77,78] name[78,79] )[79,80] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[18,21]
        callee: Identifier[18,19] name="f"
  body[1]: ExpressionStatement[23,52]
    expression: AssignmentExpression[23,51] operator="="
      left: Identifier[23,24] name="y"
      right: SequenceExpression[37,41]
        expressions[0]: Identifier[37,38] name="b"
        expressions[1]: Identifier[40,41] name="c"
  body[2]: ExpressionStatement[53,80]
    expression: AssignmentExpression[53,80] operator="="
      left: Identifier[53,54] name="z"
      right: CallExpression[57,80]
        callee: Identifier[66,67] name="g"
        arguments: Identifier[78,79] name="h"
```

## prints {"mode":"beautify"}: code

```
x = f();
y = (b, c);
z = g(h);
```

## prints {"mode":"minify"}: code

```
x=f();y=(b,c);z=g(h);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=f(),y=(b,c),z=g(h);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=f();y=(/* a */b,c/* d */);z=/* e */g/* f */(h);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=f();y=(/* a */b,c/* d */);z=/* e */g/* f */(h);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=/*@__PURE__*/f()
y=(/* a */b,c/* d */)
z=/* e */g/* f */(h)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=f(),y=(b,c),z=g(h);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=f(),y=(b,c),z=g(h);
```

## prints {"mode":"copy"}: code

```
x = /*@__PURE__*/ f(); y = (/* a */ (b, c) /* d */); z = (/* e */ g) /* f */ (h)
```
