## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] return[27,33] false[34,39] ;[39,40] }[41,42] name[43,44] ([44,45] )[45,46] ||[47,49] ([50,51] ([51,52] name[52,53] =[54,55] num[56,57] )[57,58] ||[59,61] num[62,63] )[63,64] ;[64,65] name[66,67] ([67,68] )[68,69] ||[70,72] ([73,74] ([74,75] name[75,76] =[77,78] num[79,80] ,[80,81] name[82,83] =[84,85] num[86,87] )[87,88] &&[89,91] num[92,93] )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,109] )[109,110] ;[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,42]
    id: Identifier[20,21] name="f"
    body: BlockStatement[24,42]
      body: ReturnStatement[27,40]
        argument: Literal[34,39] value=false raw="false"
  body[2]: ExpressionStatement[43,65]
    expression: LogicalExpression[43,64] operator="||"
      left: CallExpression[43,46]
        callee: Identifier[43,44] name="f"
      right: LogicalExpression[51,63] operator="||"
        left: AssignmentExpression[52,57] operator="="
          left: Identifier[52,53] name="b"
          right: Literal[56,57] value=1 raw="1"
        right: Literal[62,63] value=0 raw="0"
  body[3]: ExpressionStatement[66,95]
    expression: LogicalExpression[66,94] operator="||"
      left: CallExpression[66,69]
        callee: Identifier[66,67] name="f"
      right: LogicalExpression[74,93] operator="&&"
        left: SequenceExpression[75,87]
          expressions[0]: AssignmentExpression[75,80] operator="="
            left: Identifier[75,76] name="b"
            right: Literal[79,80] value=2 raw="2"
          expressions[1]: AssignmentExpression[82,87] operator="="
            left: Identifier[82,83] name="b"
            right: Literal[86,87] value=3 raw="3"
        right: Literal[92,93] value=1 raw="1"
  body[4]: ExpressionStatement[96,111]
    expression: CallExpression[96,110]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: Identifier[108,109] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 0;
function f() {
  return false;
}
f() || ((b = 1) || 0);
f() || (b = 2, b = 3) && 1;
console.log(b);
```

## prints {"mode":"minify"}: code

```
var b=0;function f(){return false}f()||((b=1)||0);f()||(b=2,b=3)&&1;console.log(b);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=0;function f(){return!1}f()||(b=1),f()||(b=2,b=3),console.log(b);
```

## prints {"mode":"copy"}: code

```
var b = 0;
function f() {
	return false;
}
f() || ((b = 1) || 0);
f() || ((b = 2, b = 3) && 1);
console.log(b);

```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
console.log(3);
```
