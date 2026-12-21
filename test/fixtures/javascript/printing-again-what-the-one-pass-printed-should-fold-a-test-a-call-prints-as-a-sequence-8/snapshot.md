## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] name[34,35] ([35,36] ([36,37] name[37,38] ([38,39] )[39,40] ,[40,41] name[42,43] ([43,44] )[44,45] )[45,46] ?[47,48] name[49,50] :[51,52] name[53,54] )[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="n"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="h"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=0 raw="0"
  body[1]: ExpressionStatement[34,56]
    expression: CallExpression[34,55]
      callee: Identifier[34,35] name="f"
      arguments: ConditionalExpression[36,54]
        test: SequenceExpression[37,45]
          expressions[0]: CallExpression[37,40]
            callee: Identifier[37,38] name="g"
          expressions[1]: CallExpression[42,45]
            callee: Identifier[42,43] name="n"
        consequent: Identifier[49,50] name="a"
        alternate: Identifier[53,54] name="b"
```

## prints {"mode":"beautify"}: code

```
function n() {
  h();
  return 0;
}
f((g(), n()) ? a : b);
```

## prints {"mode":"minify"}: code

```
function n(){h();return 0}f((g(),n())?a:b);
```

## prints {"mode":"copy"}: code

```
function n() {
	h();
	return 0;
}
f((g(), n()) ? a : b);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),h(),b));
```
