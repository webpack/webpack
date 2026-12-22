## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[17,18] }[18,19] function[20,28] name[29,36] ([36,37] )[37,38] {[38,39] }[39,40] function[41,49] name[50,56] ([56,57] )[57,58] {[58,59] }[59,60] name[61,62] ([62,63] name[63,69] ,[69,70] name[71,78] ,[78,79] name[80,86] )[86,87] ;[87,88] name[89,90] ([90,91] name[91,97] ,[97,98] name[99,106] ,[106,107] name[108,114] )[114,115] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,19]
    id: Identifier[9,15] name="keepMe"
    body: BlockStatement[17,19]
  body[1]: FunctionDeclaration[20,40]
    id: Identifier[29,36] name="keepToo"
    body: BlockStatement[38,40]
  body[2]: FunctionDeclaration[41,60]
    id: Identifier[50,56] name="dropMe"
    body: BlockStatement[58,60]
  body[3]: ExpressionStatement[61,88]
    expression: CallExpression[61,87]
      callee: Identifier[61,62] name="g"
      arguments[0]: Identifier[63,69] name="keepMe"
      arguments[1]: Identifier[71,78] name="keepToo"
      arguments[2]: Identifier[80,86] name="dropMe"
  body[4]: ExpressionStatement[89,115]
    expression: CallExpression[89,115]
      callee: Identifier[89,90] name="g"
      arguments[0]: Identifier[91,97] name="keepMe"
      arguments[1]: Identifier[99,106] name="keepToo"
      arguments[2]: Identifier[108,114] name="dropMe"
```

## prints {"mode":"beautify"}: code

```
function keepMe() {}
function keepToo() {}
function dropMe() {}
g(keepMe, keepToo, dropMe);
g(keepMe, keepToo, dropMe);
```

## prints {"mode":"minify"}: code

```
function keepMe(){}function keepToo(){}function dropMe(){}g(keepMe,keepToo,dropMe);g(keepMe,keepToo,dropMe);
```

## prints {"mode":"copy"}: code

```
function keepMe(){} function keepToo(){} function dropMe(){} g(keepMe, keepToo, dropMe); g(keepMe, keepToo, dropMe)
```

## prints {"mode":"minify","compress":{},"mangle":{"keep_fnames":{"regexp":"keep","flags":"g"}},"keep_fnames":{"regexp":"keep","flags":"g"},"toplevel":true}: code

```
function keepMe(){}function keepToo(){}function e(){}g(keepMe,keepToo,e);g(keepMe,keepToo,e);
```
