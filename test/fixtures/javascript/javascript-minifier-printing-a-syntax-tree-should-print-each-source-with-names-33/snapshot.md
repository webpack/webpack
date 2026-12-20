## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] ([22,23] comment[24,28|26,28|24,26]// name[30,31] +/-[32,33] name[34,35] )[36,37] }[38,39] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] throw[55,60] comment[61,66|63,64|61,63]/* new[67,70] name[71,76] ([76,77] )[77,78] }[79,80] name[81,82] ([82,83] comment[83,91|85,89|83,85]/* name[92,93] ,[93,94] comment[95,102|97,100|95,97]/* name[103,104] )[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,39]
      body: ReturnStatement[15,37]
        argument: BinaryExpression[30,35] operator="+"
          left: Identifier[30,31] name="a"
          right: Identifier[34,35] name="b"
  body[1]: FunctionDeclaration[40,80]
    id: Identifier[49,50] name="g"
    body: BlockStatement[53,80]
      body: ThrowStatement[55,78]
        argument: NewExpression[67,78]
          callee: Identifier[71,76] name="Error"
  body[2]: ExpressionStatement[81,105]
    expression: CallExpression[81,105]
      callee: Identifier[81,82] name="h"
      arguments[0]: Identifier[92,93] name="x"
      arguments[1]: Identifier[103,104] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return a + b;
}
function g() {
  throw new Error();
}
h(x, y);
```

## prints {"mode":"minify"}: code

```
function f(){return a+b}function g(){throw new Error}h(x,y);
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function f(){return a+b}function g(){throw Error()}h(/*! a */x,y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function f(){// c
return a+b}function g(){/*x*/throw Error()}h(/*! a */x,/* b */y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function f(){// c
return a+b}function g(){/*x*/throw Error()}h(/*! a */x,/* b */y);
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function f(){// c
return a+b}function g(){/*x*/throw Error()}h(/*! a */x,/* b */y)

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function f(){return a+b}function g(){throw Error()}h(/*! a */x,y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function f(){return a+b}function g(){throw Error()}h(/*! a */x,y);
```

## prints {"mode":"copy"}: code

```
function f() { return ( // c
 a + b ) } function g() { throw /*x*/ new Error() } h(/*! a */ x, /* b */ y)
```
