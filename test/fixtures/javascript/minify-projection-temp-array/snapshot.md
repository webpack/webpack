## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,37] =[38,39] name[40,44] .[44,45] name[45,50] ([50,51] string[51,58|52,57]="[2,3]" )[58,59] ,[59,60] name[63,64] =[65,66] name[67,82] [[82,83] num[83,84] ][84,85] ,[85,86] name[89,90] =[91,92] name[93,108] [[108,109] num[109,110] ][110,111] ;[111,112] return[114,120] name[121,122] +/-[123,124] name[125,126] ;[126,127] }[128,129] name[130,137] .[137,138] name[138,141] ([141,142] name[142,145] ([145,146] )[146,147] ,[147,148] name[149,152] ([152,153] )[153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: FunctionDeclaration[0,129]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,129]
      body[0]: VariableDeclaration[18,112] kind="var"
        declarations[0]: VariableDeclarator[22,59]
          id: Identifier[22,37] name="temporaryResult"
          init: CallExpression[40,59]
            callee: MemberExpression[40,50]
              object: Identifier[40,44] name="JSON"
              property: Identifier[45,50] name="parse"
            arguments: Literal[51,58] value="[2,3]" raw="\"[2,3]\""
        declarations[1]: VariableDeclarator[63,85]
          id: Identifier[63,64] name="a"
          init: MemberExpression[67,85] computed
            object: Identifier[67,82] name="temporaryResult"
            property: Literal[83,84] value=0 raw="0"
        declarations[2]: VariableDeclarator[89,111]
          id: Identifier[89,90] name="b"
          init: MemberExpression[93,111] computed
            object: Identifier[93,108] name="temporaryResult"
            property: Literal[109,110] value=1 raw="1"
      body[1]: ReturnStatement[114,127]
        argument: BinaryExpression[121,126] operator="+"
          left: Identifier[121,122] name="a"
          right: Identifier[125,126] name="b"
  body[1]: ExpressionStatement[130,156]
    expression: CallExpression[130,155]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments[0]: CallExpression[142,147]
        callee: Identifier[142,145] name="run"
      arguments[1]: CallExpression[149,154]
        callee: Identifier[149,152] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var temporaryResult = JSON.parse("[2,3]"),
  a = temporaryResult[0],
  b = temporaryResult[1];
  return a + b;
}
console.log(run(), run());
```

## prints {"mode":"minify"}: code

```
function run(){var temporaryResult=JSON.parse("[2,3]"),a=temporaryResult[0],b=temporaryResult[1];return a+b}console.log(run(),run());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function run(){var b=JSON.parse("[2,3]"),a=b[0],b=b[1];return a+b}console.log(run(),run());
```

## prints {"mode":"copy"}: code

```
function run() {
	var temporaryResult = JSON.parse("[2,3]"),
		a = temporaryResult[0],
		b = temporaryResult[1];
	return a + b;
}
console.log(run(), run());

```
