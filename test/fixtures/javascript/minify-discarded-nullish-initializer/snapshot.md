## tokenizes: tokens

```
export[0,6] {[7,8] }[8,9] ;[9,10] function[12,20] name[21,28] ([28,29] )[29,30] {[31,32] throw[34,39] new[40,43] name[44,49] ([49,50] string[50,64|51,63]="must not run" )[64,65] ;[65,66] }[67,68] var[70,73] name[74,80] =[81,82] ([83,84] {[84,85] }[85,86] )[86,87] ??[88,90] name[91,98] ([98,99] )[99,100] ;[100,101] var[102,105] name[106,114] =[115,116] ([117,118] function[118,126] ([127,128] )[128,129] {[130,131] }[131,132] )[132,133] ??[134,136] name[137,144] ([144,145] )[145,146] ;[146,147] var[148,151] name[152,163] =[164,165] ([166,167] class[167,172] {[173,174] }[174,175] )[175,176] ??[177,179] name[180,187] ([187,188] )[188,189] ;[189,190] for[191,194] ([195,196] name[196,199] name[200,205] =[206,207] num[208,209] ;[209,210] name[211,216] </>/<=/>=[217,218] num[219,220] ;[220,221] name[222,227] ++/--[227,229] )[229,230] {[231,232] var[234,237] name[238,245] =[246,247] ([248,249] {[249,250] name[251,256] :[256,257] num[258,259] }[260,261] )[261,262] ??[263,265] name[266,271] name[272,279] ([279,280] )[280,281] ;[281,282] name[284,291] .[291,292] name[292,295] ([295,296] name[296,301] )[301,302] ;[302,303] }[304,305] name[306,313] .[313,314] name[314,317] ([317,318] string[318,324|319,323]="done" )[324,325] ;[325,326] end=327
```

## parses: tree

```
Program[0,327] sourceType="module"
  body[0]: ExportNamedDeclaration[0,10]
  body[1]: FunctionDeclaration[12,68]
    id: Identifier[21,28] name="skipped"
    body: BlockStatement[31,68]
      body: ThrowStatement[34,66]
        argument: NewExpression[40,65]
          callee: Identifier[44,49] name="Error"
          arguments: Literal[50,64] value="must not run" raw="\"must not run\""
  body[2]: VariableDeclaration[70,101] kind="var"
    declarations: VariableDeclarator[74,100]
      id: Identifier[74,80] name="object"
      init: LogicalExpression[83,100] operator="??"
        left: ObjectExpression[84,86]
        right: CallExpression[91,100]
          callee: Identifier[91,98] name="skipped"
  body[3]: VariableDeclaration[102,147] kind="var"
    declarations: VariableDeclarator[106,146]
      id: Identifier[106,114] name="callable"
      init: LogicalExpression[117,146] operator="??"
        left: FunctionExpression[118,132]
          body: BlockStatement[130,132]
        right: CallExpression[137,146]
          callee: Identifier[137,144] name="skipped"
  body[4]: VariableDeclaration[148,190] kind="var"
    declarations: VariableDeclarator[152,189]
      id: Identifier[152,163] name="constructor"
      init: LogicalExpression[166,189] operator="??"
        left: ClassExpression[167,175]
          body: ClassBody[173,175]
        right: CallExpression[180,189]
          callee: Identifier[180,187] name="skipped"
  body[5]: ForStatement[191,305]
    init: VariableDeclaration[196,209] kind="let"
      declarations: VariableDeclarator[200,209]
        id: Identifier[200,205] name="index"
        init: Literal[208,209] value=0 raw="0"
    test: BinaryExpression[211,220] operator="<"
      left: Identifier[211,216] name="index"
      right: Literal[219,220] value=2 raw="2"
    update: UpdateExpression[222,229] operator="++"
      argument: Identifier[222,227] name="index"
    body: BlockStatement[231,305]
      body[0]: VariableDeclaration[234,282] kind="var"
        declarations: VariableDeclarator[238,281]
          id: Identifier[238,245] name="awaited"
          init: LogicalExpression[248,281] operator="??"
            left: ObjectExpression[249,261]
              properties: Property[251,259] kind="init"
                key: Identifier[251,256] name="value"
                value: Literal[258,259] value=1 raw="1"
            right: AwaitExpression[266,281]
              argument: CallExpression[272,281]
                callee: Identifier[272,279] name="skipped"
      body[1]: ExpressionStatement[284,303]
        expression: CallExpression[284,302]
          callee: MemberExpression[284,295]
            object: Identifier[284,291] name="console"
            property: Identifier[292,295] name="log"
          arguments: Identifier[296,301] name="index"
  body[6]: ExpressionStatement[306,326]
    expression: CallExpression[306,325]
      callee: MemberExpression[306,317]
        object: Identifier[306,313] name="console"
        property: Identifier[314,317] name="log"
      arguments: Literal[318,324] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
export {};

function skipped() {
  throw new Error("must not run");
}

var object = {} ?? skipped();
var callable = function () {} ?? skipped();
var constructor = class {} ?? skipped();
for (let index = 0; index < 2; index++) {
  var awaited = { value: 1 } ?? await skipped();
  console.log(index);
}
console.log("done");
```

## prints {"mode":"minify"}: code

```
export{};function skipped(){throw new Error("must not run")}var object={}??skipped();var callable=function(){}??skipped();var constructor=class{}??skipped();for(let index=0;index<2;index++){var awaited={value:1}??await skipped();console.log(index)}console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export{};({}),function(){},class{};for(let index=0;index<2;index++){({value:1});console.log(index)}console.log("done");
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"module":true}: code

```
export{};({}),function(){},class{};for(let e=0;e<2;e++){({value:1});console.log(e)}console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"format":{"semicolons":false}}: code

```
export{};({}),function(){},class{}
for(let e=0;e<2;e++){({value:1})
console.log(e)}console.log("done")

```

## prints {"mode":"copy"}: code

```
export {};

function skipped() {
	throw new Error("must not run");
}

var object = ({}) ?? skipped();
var callable = (function () {}) ?? skipped();
var constructor = (class {}) ?? skipped();
for (let index = 0; index < 2; index++) {
	var awaited = ({ value: 1 }) ?? await skipped();
	console.log(index);
}
console.log("done");

```

## prints {"mode":"minify","module":true,"mangle":false}: code

```
export{};({}),function(){},class{};for(let index=0;index<2;index++){({value:1});console.log(index)}console.log("done");
```
