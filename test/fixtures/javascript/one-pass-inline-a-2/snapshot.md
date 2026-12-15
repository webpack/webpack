## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] for[19,22] ([23,24] var[24,27] name[28,29] =[30,31] num[32,33] ;[33,34] name[35,36] </>/<=/>=[37,38] num[39,40] ;[40,41] name[42,43] ++/--[43,45] )[45,46] {[47,48] }[48,49] name[51,58] .[58,59] name[59,62] ([62,63] string[63,69|64,68]="test" ,[69,70] name[71,72] )[72,73] ;[73,74] }[75,76] var[77,80] name[81,84] =[85,86] function[87,95] ([96,97] name[97,98] )[98,99] {[100,101] name[103,107] ([107,108] )[108,109] ;[109,110] name[112,119] .[119,120] name[120,123] ([123,124] name[124,125] )[125,126] ;[126,127] }[128,129] ;[129,130] name[131,134] ([134,135] num[135,136] )[136,137] ;[137,138] name[139,142] ([142,143] num[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,13] name="test"
    body: BlockStatement[16,76]
      body[0]: ForStatement[19,49]
        init: VariableDeclaration[24,33] kind="var"
          declarations: VariableDeclarator[28,33]
            id: Identifier[28,29] name="i"
            init: Literal[32,33] value=0 raw="0"
        test: BinaryExpression[35,40] operator="<"
          left: Identifier[35,36] name="i"
          right: Literal[39,40] value=2 raw="2"
        update: UpdateExpression[42,45] operator="++"
          argument: Identifier[42,43] name="i"
        body: BlockStatement[47,49]
      body[1]: ExpressionStatement[51,74]
        expression: CallExpression[51,73]
          callee: MemberExpression[51,62]
            object: Identifier[51,58] name="console"
            property: Identifier[59,62] name="log"
          arguments[0]: Literal[63,69] value="test" raw="\"test\""
          arguments[1]: Identifier[71,72] name="i"
  body[1]: VariableDeclaration[77,130] kind="var"
    declarations: VariableDeclarator[81,129]
      id: Identifier[81,84] name="run"
      init: FunctionExpression[87,129]
        params: Identifier[97,98] name="i"
        body: BlockStatement[100,129]
          body[0]: ExpressionStatement[103,110]
            expression: CallExpression[103,109]
              callee: Identifier[103,107] name="test"
          body[1]: ExpressionStatement[112,127]
            expression: CallExpression[112,126]
              callee: MemberExpression[112,123]
                object: Identifier[112,119] name="console"
                property: Identifier[120,123] name="log"
              arguments: Identifier[124,125] name="i"
  body[2]: ExpressionStatement[131,138]
    expression: CallExpression[131,137]
      callee: Identifier[131,134] name="run"
      arguments: Literal[135,136] value=5 raw="5"
  body[3]: ExpressionStatement[139,146]
    expression: CallExpression[139,145]
      callee: Identifier[139,142] name="run"
      arguments: Literal[143,144] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
function test() {
  for (var i = 0; i < 2; i++) {}
  console.log("test", i);
}
var run =
  function(i) {
    test();
    console.log(i);
  };
run(5);
run(6);
```

## prints {"mode":"minify"}: code

```
function test(){for(var i=0;i<2;i++){}console.log("test",i)}var run=function(i){test();console.log(i)};run(5);run(6);
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
var run=function(i){(function(){for(var i=0;i<2;i++);console.log(`test`,i)})();console.log(i)};run(5),run(6);
```

## prints {"mode":"copy"}: code

```
function test() {
	for (var i = 0; i < 2; i++) {}
	console.log("test", i);
}
var run = function (i) {
	test();
	console.log(i);
};
run(5);
run(6);

```
