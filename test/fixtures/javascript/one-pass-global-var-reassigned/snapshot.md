## tokenizes: tokens

```
comment[0,59|2,59|0,2]// var[60,63] name[64,68] =[69,70] num[71,72] ;[72,73] name[74,78] =[79,80] num[81,82] ;[82,83] var[84,87] name[88,93] ;[93,94] name[95,100] =[101,102] num[103,104] ;[104,105] function[106,114] name[115,120] ([120,121] )[121,122] {[123,124] var[126,129] name[130,135] =[136,137] num[138,139] ;[139,140] name[142,147] =[148,149] num[150,151] ;[151,152] return[154,160] name[161,166] ;[166,167] }[168,169] name[170,177] .[177,178] name[178,181] ([181,182] name[182,186] ,[186,187] name[188,193] ,[193,194] name[195,200] ([200,201] )[201,202] )[202,203] ;[203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body[0]: VariableDeclaration[60,73] kind="var"
    declarations: VariableDeclarator[64,72]
      id: Identifier[64,68] name="slot"
      init: Literal[71,72] value=1 raw="1"
  body[1]: ExpressionStatement[74,83]
    expression: AssignmentExpression[74,82] operator="="
      left: Identifier[74,78] name="slot"
      right: Literal[81,82] value=2 raw="2"
  body[2]: VariableDeclaration[84,94] kind="var"
    declarations: VariableDeclarator[88,93]
      id: Identifier[88,93] name="unset"
  body[3]: ExpressionStatement[95,105]
    expression: AssignmentExpression[95,104] operator="="
      left: Identifier[95,100] name="unset"
      right: Literal[103,104] value=3 raw="3"
  body[4]: FunctionDeclaration[106,169]
    id: Identifier[115,120] name="local"
    body: BlockStatement[123,169]
      body[0]: VariableDeclaration[126,140] kind="var"
        declarations: VariableDeclarator[130,139]
          id: Identifier[130,135] name="value"
          init: Literal[138,139] value=1 raw="1"
      body[1]: ExpressionStatement[142,152]
        expression: AssignmentExpression[142,151] operator="="
          left: Identifier[142,147] name="value"
          right: Literal[150,151] value=4 raw="4"
      body[2]: ReturnStatement[154,167]
        argument: Identifier[161,166] name="value"
  body[5]: ExpressionStatement[170,204]
    expression: CallExpression[170,203]
      callee: MemberExpression[170,181]
        object: Identifier[170,177] name="console"
        property: Identifier[178,181] name="log"
      arguments[0]: Identifier[182,186] name="slot"
      arguments[1]: Identifier[188,193] name="unset"
      arguments[2]: CallExpression[195,202]
        callee: Identifier[195,200] name="local"
```

## prints {"mode":"beautify"}: code

```
var slot = 1;
slot = 2;
var unset;
unset = 3;
function local() {
  var value = 1;
  value = 4;
  return value;
}
console.log(slot, unset, local());
```

## prints {"mode":"minify"}: code

```
var slot=1;slot=2;var unset;unset=3;function local(){var value=1;value=4;return value}console.log(slot,unset,local());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(2,3,4);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var slot=1;slot=2;var unset=3;function local(){return 4}console.log(slot,unset,local());
```

## prints {"mode":"copy"}: code

```
// A setter on the global object sees each write of `slot`.
var slot = 1;
slot = 2;
var unset;
unset = 3;
function local() {
	var value = 1;
	value = 4;
	return value;
}
console.log(slot, unset, local());

```
