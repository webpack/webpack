## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] num[13,14] ,[14,15] num[16,17] ,[17,18] num[19,20] ][20,21] ;[21,22] var[23,26] name[27,32] =[33,34] num[35,36] ;[36,37] function[38,46] name[47,51] ([51,52] )[52,53] {[54,55] return[57,63] name[64,69] .[69,70] name[70,73] ([73,74] )[74,75] ;[75,76] }[77,78] var[79,82] name[83,87] ;[87,88] name[89,96] .[96,97] name[97,100] ([100,101] string[101,111|102,110]="counting" )[111,112] ;[112,113] while[114,119] ([120,121] ([121,122] name[122,126] =[127,128] name[129,133] ([133,134] )[134,135] )[135,136] ==/!=/===/!==[137,140] name[141,150] )[150,151] name[152,157] _=[158,160] name[161,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[179,184] )[184,185] ;[185,186] end=187
```

## parses: tree

```
Program[0,187] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,9] name="items"
      init: ArrayExpression[12,21]
        elements[0]: Literal[13,14] value=3 raw="3"
        elements[1]: Literal[16,17] value=2 raw="2"
        elements[2]: Literal[19,20] value=1 raw="1"
  body[1]: VariableDeclaration[23,37] kind="var"
    declarations: VariableDeclarator[27,36]
      id: Identifier[27,32] name="total"
      init: Literal[35,36] value=0 raw="0"
  body[2]: FunctionDeclaration[38,78]
    id: Identifier[47,51] name="next"
    body: BlockStatement[54,78]
      body: ReturnStatement[57,76]
        argument: CallExpression[64,75]
          callee: MemberExpression[64,73]
            object: Identifier[64,69] name="items"
            property: Identifier[70,73] name="pop"
  body[3]: VariableDeclaration[79,88] kind="var"
    declarations: VariableDeclarator[83,87]
      id: Identifier[83,87] name="item"
  body[4]: ExpressionStatement[89,113]
    expression: CallExpression[89,112]
      callee: MemberExpression[89,100]
        object: Identifier[89,96] name="console"
        property: Identifier[97,100] name="log"
      arguments: Literal[101,111] value="counting" raw="\"counting\""
  body[5]: WhileStatement[114,166]
    test: BinaryExpression[121,150] operator="!=="
      left: AssignmentExpression[122,135] operator="="
        left: Identifier[122,126] name="item"
        right: CallExpression[129,135]
          callee: Identifier[129,133] name="next"
      right: Identifier[141,150] name="undefined"
    body: ExpressionStatement[152,166]
      expression: AssignmentExpression[152,165] operator="+="
        left: Identifier[152,157] name="total"
        right: Identifier[161,165] name="item"
  body[6]: ExpressionStatement[167,186]
    expression: CallExpression[167,185]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments: Identifier[179,184] name="total"
```

## prints {"mode":"beautify"}: code

```
var items = [3, 2, 1];
var total = 0;
function next() {
  return items.pop();
}
var item;
console.log("counting");
while ((item = next()) !== undefined) total += item;
console.log(total);
```

## prints {"mode":"minify"}: code

```
var items=[3,2,1];var total=0;function next(){return items.pop()}var item;console.log("counting");while((item=next())!==undefined)total+=item;console.log(total);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var items=[3,2,1],total=0,item;function next(){return items.pop()}for(console.log("counting");(item=next())!==void 0;)total+=item;console.log(total);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var items=[3,2,1],total=0,item;function next(){return items.pop()}for(console.log(`counting`);(item=next())!==void 0;)total+=item;console.log(total);
```

## prints {"mode":"copy"}: code

```
var items = [3, 2, 1];
var total = 0;
function next() {
	return items.pop();
}
var item;
console.log("counting");
while ((item = next()) !== undefined) total += item;
console.log(total);

```
