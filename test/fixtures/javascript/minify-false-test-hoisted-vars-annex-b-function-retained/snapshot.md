## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[14,22] name[23,26] ([26,27] )[27,28] {[28,29] var[29,32] name[33,39] =[39,40] typeof[40,46] name[47,52] ;[52,53] if[53,55] ([55,56] ([56,57] name[57,63] .[63,64] name[64,68] ([68,69] string[69,75|70,74]="test" )[75,76] ,[76,77] false[77,82] )[82,83] )[83,84] {[84,85] function[85,93] name[94,99] ([99,100] )[100,101] {[101,102] }[102,103] }[103,104] return[104,110] name[111,117] +/-[117,118] string[118,121|119,120]="|" +/-[121,122] typeof[122,128] name[129,134] }[134,135] name[135,142] .[142,143] name[143,146] ([146,147] name[147,150] ([150,151] )[151,152] ,[152,153] name[153,159] .[159,160] name[160,164] ([164,165] string[165,168|166,167]="|" )[168,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[14,135]
    id: Identifier[23,26] name="run"
    body: BlockStatement[28,135]
      body[0]: VariableDeclaration[29,53] kind="var"
        declarations: VariableDeclarator[33,52]
          id: Identifier[33,39] name="before"
          init: UnaryExpression[40,52] prefix operator="typeof"
            argument: Identifier[47,52] name="inner"
      body[1]: IfStatement[53,104]
        test: SequenceExpression[57,82]
          expressions[0]: CallExpression[57,76]
            callee: MemberExpression[57,68]
              object: Identifier[57,63] name="events"
              property: Identifier[64,68] name="push"
            arguments: Literal[69,75] value="test" raw="\"test\""
          expressions[1]: Literal[77,82] value=false raw="false"
        consequent: BlockStatement[84,104]
          body: FunctionDeclaration[85,103]
            id: Identifier[94,99] name="inner"
            body: BlockStatement[101,103]
      body[2]: ReturnStatement[104,134]
        argument: BinaryExpression[111,134] operator="+"
          left: BinaryExpression[111,121] operator="+"
            left: Identifier[111,117] name="before"
            right: Literal[118,121] value="|" raw="\"|\""
          right: UnaryExpression[122,134] prefix operator="typeof"
            argument: Identifier[129,134] name="inner"
  body[2]: ExpressionStatement[135,171]
    expression: CallExpression[135,170]
      callee: MemberExpression[135,146]
        object: Identifier[135,142] name="console"
        property: Identifier[143,146] name="log"
      arguments[0]: CallExpression[147,152]
        callee: Identifier[147,150] name="run"
      arguments[1]: CallExpression[153,169]
        callee: MemberExpression[153,164]
          object: Identifier[153,159] name="events"
          property: Identifier[160,164] name="join"
        arguments: Literal[165,168] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function run() {
  var before = typeof inner;
  if (events.push("test"), false) {
    function inner() {}
  }
  return before + "|" + typeof inner;
}
console.log(run(), events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function run(){var before=typeof inner;if(events.push("test"),false){function inner(){}}return before+"|"+typeof inner}console.log(run(),events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[];function run(){var before=typeof inner;if(events.push(`test`),0){function inner(){}}return before+`|`+typeof inner}console.log(run(),events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[];function run(){var before=typeof inner;if((events.push("test"),false)){function inner(){}}return before+"|"+typeof inner}console.log(run(),events.join("|"));

```
