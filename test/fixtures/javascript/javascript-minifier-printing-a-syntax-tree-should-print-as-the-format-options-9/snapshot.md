## tokenizes: tokens

```
name[0,1] ([1,2] comment[2,9|4,7|2,4]/* )[9,10] ;[10,11] name[12,13] ([13,14] {[14,15] comment[16,23|18,21|16,18]/* }[24,25] )[25,26] ;[26,27] name[28,29] ([29,30] [[30,31] comment[32,39|34,37|32,34]/* ][40,41] )[41,42] ;[42,43] function[44,52] name[53,54] ([54,55] )[55,56] {[57,58] comment[59,66|61,64|59,61]/* }[67,68] class[69,74] name[75,76] {[77,78] comment[79,86|81,84|79,81]/* }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: CallExpression[0,10]
      callee: Identifier[0,1] name="f"
  body[1]: ExpressionStatement[12,27]
    expression: CallExpression[12,26]
      callee: Identifier[12,13] name="g"
      arguments: ObjectExpression[14,25]
  body[2]: ExpressionStatement[28,43]
    expression: CallExpression[28,42]
      callee: Identifier[28,29] name="h"
      arguments: ArrayExpression[30,41]
  body[3]: FunctionDeclaration[44,68]
    id: Identifier[53,54] name="k"
    body: BlockStatement[57,68]
  body[4]: ClassDeclaration[69,88]
    id: Identifier[75,76] name="C"
    body: ClassBody[77,88]
```

## prints {"mode":"beautify"}: code

```
f();
g({});
h([]);
function k() {}
class C {}
```

## prints {"mode":"minify"}: code

```
f();g({});h([]);function k(){}class C{}
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
/* a */ /* c */f(),g({/* b */}),h([]);function k(){/* d */}class C{/* e */}
```

## prints {"mode":"copy"}: code

```
f(/* a */); g({ /* b */ }); h([ /* c */ ]); function k() { /* d */ } class C { /* e */ }
```
