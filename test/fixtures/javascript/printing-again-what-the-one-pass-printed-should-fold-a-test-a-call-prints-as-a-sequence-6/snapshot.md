## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[16,22] name[23,24] ([24,25] )[25,26] ,[26,27] num[28,29] ;[29,30] }[31,32] function[33,41] name[42,43] ([43,44] )[44,45] {[46,47] return[49,55] name[56,57] ([57,58] )[58,59] ,[59,60] num[61,62] ;[62,63] }[64,65] name[66,67] ([67,68] ([68,69] name[69,70] ([70,71] )[71,72] ,[72,73] name[74,75] )[75,76] )[76,77] ;[77,78] name[79,80] ([80,81] name[81,82] ([82,83] )[83,84] ?[85,86] name[87,88] :[89,90] name[91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,32]
      body: ReturnStatement[16,30]
        argument: SequenceExpression[23,29]
          expressions[0]: CallExpression[23,26]
            callee: Identifier[23,24] name="g"
          expressions[1]: Literal[28,29] value=1 raw="1"
  body[1]: FunctionDeclaration[33,65]
    id: Identifier[42,43] name="n"
    body: BlockStatement[46,65]
      body: ReturnStatement[49,63]
        argument: SequenceExpression[56,62]
          expressions[0]: CallExpression[56,59]
            callee: Identifier[56,57] name="h"
          expressions[1]: Literal[61,62] value=0 raw="0"
  body[2]: ExpressionStatement[66,78]
    expression: CallExpression[66,77]
      callee: Identifier[66,67] name="f"
      arguments: SequenceExpression[69,75]
        expressions[0]: CallExpression[69,72]
          callee: Identifier[69,70] name="m"
        expressions[1]: Identifier[74,75] name="a"
  body[3]: ExpressionStatement[79,94]
    expression: CallExpression[79,93]
      callee: Identifier[79,80] name="f"
      arguments: ConditionalExpression[81,92]
        test: CallExpression[81,84]
          callee: Identifier[81,82] name="n"
        consequent: Identifier[87,88] name="a"
        alternate: Identifier[91,92] name="b"
```

## prints {"mode":"beautify"}: code

```
function m() {
  return g(), 1;
}
function n() {
  return h(), 0;
}
f((m(), a));
f(n() ? a : b);
```

## prints {"mode":"minify"}: code

```
function m(){return g(),1}function n(){return h(),0}f((m(),a));f(n()?a:b);
```

## prints {"mode":"copy"}: code

```
function m() {
	return g(), 1;
}
function n() {
	return h(), 0;
}
f((m(), a));
f(n() ? a : b);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),a)),f((h(),b));
```
