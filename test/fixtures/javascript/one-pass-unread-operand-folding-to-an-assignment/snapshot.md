## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] return[27,33] false[34,39] ;[39,40] }[41,42] name[43,44] ([44,45] )[45,46] ||[47,49] ([50,51] num[51,52] &&[53,55] ([56,57] name[57,58] =[59,60] num[61,62] )[62,63] &&[64,66] num[67,68] )[68,69] ;[69,70] name[71,78] .[78,79] name[79,82] ([82,83] name[83,84] )[84,85] ;[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,42]
    id: Identifier[20,21] name="f"
    body: BlockStatement[24,42]
      body: ReturnStatement[27,40]
        argument: Literal[34,39] value=false raw="false"
  body[2]: ExpressionStatement[43,70]
    expression: LogicalExpression[43,69] operator="||"
      left: CallExpression[43,46]
        callee: Identifier[43,44] name="f"
      right: LogicalExpression[51,68] operator="&&"
        left: LogicalExpression[51,63] operator="&&"
          left: Literal[51,52] value=3 raw="3"
          right: AssignmentExpression[57,62] operator="="
            left: Identifier[57,58] name="b"
            right: Literal[61,62] value=1 raw="1"
        right: Literal[67,68] value=0 raw="0"
  body[3]: ExpressionStatement[71,86]
    expression: CallExpression[71,85]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: Identifier[83,84] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 0;
function f() {
  return false;
}
f() || 3 && (b = 1) && 0;
console.log(b);
```

## prints {"mode":"minify"}: code

```
var b=0;function f(){return false}f()||3&&(b=1)&&0;console.log(b);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=0;function f(){return!1}f()||(b=1),console.log(b);
```

## prints {"mode":"copy"}: code

```
var b = 0;
function f() {
	return false;
}
f() || (3 && (b = 1) && 0);
console.log(b);

```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
console.log(1);
```
