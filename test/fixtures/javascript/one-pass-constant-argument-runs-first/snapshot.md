## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] name[51,56] ;[56,57] }[58,59] function[60,68] name[69,73] ([73,74] name[74,75] )[75,76] {[77,78] name[80,87] .[87,88] name[88,91] ([91,92] name[92,93] ,[93,94] name[95,100] )[100,101] ;[101,102] }[103,104] var[105,108] name[109,115] =[116,117] ([118,119] name[119,123] ([123,124] )[124,125] ,[125,126] num[127,128] )[128,129] ;[129,130] name[131,135] ([135,136] name[136,142] )[142,143] ;[143,144] function[145,153] name[154,159] ([159,160] name[160,161] )[161,162] {[163,164] return[166,172] name[173,174] *[175,176] num[177,178] ;[178,179] }[180,181] var[182,185] name[186,191] =[192,193] ([194,195] name[195,199] ([199,200] )[200,201] ,[201,202] num[203,204] )[204,205] ;[205,206] name[207,214] .[214,215] name[215,218] ([218,219] name[219,224] ([224,225] name[225,230] )[230,231] ,[231,232] name[233,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,59]
    id: Identifier[24,28] name="bump"
    body: BlockStatement[31,59]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="count"
      body[1]: ReturnStatement[44,57]
        argument: Identifier[51,56] name="count"
  body[2]: FunctionDeclaration[60,104]
    id: Identifier[69,73] name="show"
    params: Identifier[74,75] name="x"
    body: BlockStatement[77,104]
      body: ExpressionStatement[80,102]
        expression: CallExpression[80,101]
          callee: MemberExpression[80,91]
            object: Identifier[80,87] name="console"
            property: Identifier[88,91] name="log"
          arguments[0]: Identifier[92,93] name="x"
          arguments[1]: Identifier[95,100] name="count"
  body[3]: VariableDeclaration[105,130] kind="var"
    declarations: VariableDeclarator[109,129]
      id: Identifier[109,115] name="passed"
      init: SequenceExpression[119,128]
        expressions[0]: CallExpression[119,125]
          callee: Identifier[119,123] name="bump"
        expressions[1]: Literal[127,128] value=5 raw="5"
  body[4]: ExpressionStatement[131,144]
    expression: CallExpression[131,143]
      callee: Identifier[131,135] name="show"
      arguments: Identifier[136,142] name="passed"
  body[5]: FunctionDeclaration[145,181]
    id: Identifier[154,159] name="twice"
    params: Identifier[160,161] name="x"
    body: BlockStatement[163,181]
      body: ReturnStatement[166,179]
        argument: BinaryExpression[173,178] operator="*"
          left: Identifier[173,174] name="x"
          right: Literal[177,178] value=2 raw="2"
  body[6]: VariableDeclaration[182,206] kind="var"
    declarations: VariableDeclarator[186,205]
      id: Identifier[186,191] name="inner"
      init: SequenceExpression[195,204]
        expressions[0]: CallExpression[195,201]
          callee: Identifier[195,199] name="bump"
        expressions[1]: Literal[203,204] value=6 raw="6"
  body[7]: ExpressionStatement[207,240]
    expression: CallExpression[207,239]
      callee: MemberExpression[207,218]
        object: Identifier[207,214] name="console"
        property: Identifier[215,218] name="log"
      arguments[0]: CallExpression[219,231]
        callee: Identifier[219,224] name="twice"
        arguments: Identifier[225,230] name="inner"
      arguments[1]: Identifier[233,238] name="count"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
function bump() {
  count++;
  return count;
}
function show(x) {
  console.log(x, count);
}
var passed = (bump(), 5);
show(passed);
function twice(x) {
  return x * 2;
}
var inner = (bump(), 6);
console.log(twice(inner), count);
```

## prints {"mode":"minify"}: code

```
var count=0;function bump(){count++;return count}function show(x){console.log(x,count)}var passed=(bump(),5);show(passed);function twice(x){return x*2}var inner=(bump(),6);console.log(twice(inner),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=0;function bump(){return count++,count}(function(x){console.log(x,count)})((bump(),5));bump(),console.log(12,count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=0;function bump(){return count++,count}function show(x){console.log(x,count)}var passed=(bump(),5);show(passed);function twice(x){return x*2}var inner=(bump(),6);console.log(twice(inner),count);
```

## prints {"mode":"copy"}: code

```
var count = 0;
function bump() {
	count++;
	return count;
}
function show(x) {
	console.log(x, count);
}
var passed = (bump(), 5);
show(passed);
function twice(x) {
	return x * 2;
}
var inner = (bump(), 6);
console.log(twice(inner), count);

```
