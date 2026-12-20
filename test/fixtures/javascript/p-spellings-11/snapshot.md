## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,34] .[34,35] name[35,38] ([38,39] string[39,42|40,41]="g" )[42,43] ;[43,44] return[46,52] num[53,54] ;[54,55] }[56,57] name[58,65] .[65,66] name[66,69] ([69,70] ([70,71] name[71,72] ++/--[72,74] ,[74,75] null[76,80] )[80,81] ??[82,84] num[85,86] ,[86,87] void[88,92] name[93,94] ++/--[94,96] ??[97,99] num[100,101] ,[101,102] ([103,104] name[104,105] ++/--[105,107] ,[107,108] null[109,113] )[113,114] ||[115,117] name[118,119] ([119,120] )[120,121] ,[121,122] void[123,127] ([128,129] name[129,130] ,[130,131] name[132,133] ([133,134] )[134,135] )[135,136] ??[137,139] num[140,141] ,[141,142] name[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="y"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,57]
    id: Identifier[20,21] name="g"
    body: BlockStatement[24,57]
      body[0]: ExpressionStatement[27,44]
        expression: CallExpression[27,43]
          callee: MemberExpression[27,38]
            object: Identifier[27,34] name="console"
            property: Identifier[35,38] name="log"
          arguments: Literal[39,42] value="g" raw="\"g\""
      body[1]: ReturnStatement[46,55]
        argument: Literal[53,54] value=2 raw="2"
  body[2]: ExpressionStatement[58,146]
    expression: CallExpression[58,145]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments[0]: LogicalExpression[70,86] operator="??"
        left: SequenceExpression[71,80]
          expressions[0]: UpdateExpression[71,74] operator="++"
            argument: Identifier[71,72] name="y"
          expressions[1]: Literal[76,80] raw="null"
        right: Literal[85,86] value=1 raw="1"
      arguments[1]: LogicalExpression[88,101] operator="??"
        left: UnaryExpression[88,96] prefix operator="void"
          argument: UpdateExpression[93,96] operator="++"
            argument: Identifier[93,94] name="y"
        right: Literal[100,101] value=1 raw="1"
      arguments[2]: LogicalExpression[103,121] operator="||"
        left: SequenceExpression[104,113]
          expressions[0]: UpdateExpression[104,107] operator="++"
            argument: Identifier[104,105] name="y"
          expressions[1]: Literal[109,113] raw="null"
        right: CallExpression[118,121]
          callee: Identifier[118,119] name="g"
      arguments[3]: LogicalExpression[123,141] operator="??"
        left: UnaryExpression[123,136] prefix operator="void"
          argument: SequenceExpression[129,135]
            expressions[0]: Identifier[129,130] name="y"
            expressions[1]: CallExpression[132,135]
              callee: Identifier[132,133] name="g"
        right: Literal[140,141] value=3 raw="3"
      arguments[4]: Identifier[143,144] name="y"
```

## prints {"mode":"beautify"}: code

```
var y = 0;
function g() {
  console.log("g");
  return 2;
}
console.log(
  (y++, null) ?? 1,
  void y++ ?? 1,
  (y++, null) || g(),
  void (y, g()) ?? 3,
  y
);
```

## prints {"mode":"minify"}: code

```
var y=0;function g(){console.log("g");return 2}console.log((y++,null)??1,void y++??1,(y++,null)||g(),void(y,g())??3,y);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
var y=0;function g(){return console.log(`g`),2}console.log((y++,1),(y++,1),(y++,g()),(g(),3),y);
```

## prints {"mode":"copy"}: code

```
var y = 0;
function g() {
	console.log("g");
	return 2;
}
console.log((y++, null) ?? 1, void y++ ?? 1, (y++, null) || g(), void (y, g()) ?? 3, y);

```
