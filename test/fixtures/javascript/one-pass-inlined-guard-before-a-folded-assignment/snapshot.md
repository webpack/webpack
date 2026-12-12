## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] }[15,16] ;[16,17] var[18,21] name[22,23] =[24,25] num[26,27] ;[27,28] function[29,37] name[38,39] ([39,40] name[40,41] )[41,42] {[43,44] if[46,48] ([49,50] name[50,51] )[51,52] return[53,59] ;[59,60] name[62,63] &&[64,66] ([67,68] name[68,69] .[69,70] name[70,71] =[72,73] num[74,75] )[75,76] ;[76,77] }[78,79] name[80,81] ([81,82] num[82,83] )[83,84] ;[84,85] name[86,93] .[93,94] name[94,97] ([97,98] name[98,99] .[99,100] name[100,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: ObjectExpression[8,16]
        properties: Property[10,14] kind="init"
          key: Identifier[10,11] name="y"
          value: Literal[13,14] value=1 raw="1"
  body[1]: VariableDeclaration[18,28] kind="var"
    declarations: VariableDeclarator[22,27]
      id: Identifier[22,23] name="z"
      init: Literal[26,27] value=0 raw="0"
  body[2]: FunctionDeclaration[29,79]
    id: Identifier[38,39] name="f"
    params: Identifier[40,41] name="b"
    body: BlockStatement[43,79]
      body[0]: IfStatement[46,60]
        test: Identifier[50,51] name="z"
        consequent: ReturnStatement[53,60]
      body[1]: ExpressionStatement[62,77]
        expression: LogicalExpression[62,76] operator="&&"
          left: Identifier[62,63] name="b"
          right: AssignmentExpression[68,75] operator="="
            left: MemberExpression[68,71]
              object: Identifier[68,69] name="x"
              property: Identifier[70,71] name="y"
            right: Literal[74,75] value=2 raw="2"
  body[3]: ExpressionStatement[80,85]
    expression: CallExpression[80,84]
      callee: Identifier[80,81] name="f"
      arguments: Literal[82,83] value=4 raw="4"
  body[4]: ExpressionStatement[86,103]
    expression: CallExpression[86,102]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments: MemberExpression[98,101]
        object: Identifier[98,99] name="x"
        property: Identifier[100,101] name="y"
```

## prints {"mode":"beautify"}: code

```
var x = { y: 1 };
var z = 0;
function f(b) {
  if (z) return;
  b && (x.y = 2);
}
f(4);
console.log(x.y);
```

## prints {"mode":"minify"}: code

```
var x={y:1};var z=0;function f(b){if(z)return;b&&(x.y=2)}f(4);console.log(x.y);
```

## prints {"mode":"minify","compress":{},"mangle":false,"toplevel":true}: code

```
var x={y:1};0||(x.y=2),console.log(x.y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"toplevel":true}: code

```
var f={y:1};0||(f.y=2),console.log(f.y);
```

## prints {"mode":"copy"}: code

```
var x = { y: 1 };
var z = 0;
function f(b) {
	if (z) return;
	b && (x.y = 2);
}
f(4);
console.log(x.y);

```
