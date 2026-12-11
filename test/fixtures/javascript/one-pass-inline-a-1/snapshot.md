## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] for[19,22] ([23,24] var[24,27] name[28,29] =[30,31] num[32,33] ;[33,34] name[35,36] </>/<=/>=[37,38] num[39,40] ;[40,41] name[42,43] ++/--[43,45] )[45,46] {[47,48] }[48,49] name[51,58] .[58,59] name[59,62] ([62,63] string[63,69|64,68]="test" ,[69,70] name[71,72] )[72,73] ;[73,74] }[75,76] var[77,80] name[81,84] =[85,86] [[87,88] function[90,98] ([99,100] )[100,101] {[102,103] return[106,112] name[113,117] ([117,118] )[118,119] ;[119,120] }[122,123] ][124,125] ;[125,126] name[127,130] [[130,131] num[131,132] ][132,133] ([133,134] )[134,135] ;[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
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
  body[1]: VariableDeclaration[77,126] kind="var"
    declarations: VariableDeclarator[81,125]
      id: Identifier[81,84] name="run"
      init: ArrayExpression[87,125]
        elements: FunctionExpression[90,123]
          body: BlockStatement[102,123]
            body: ReturnStatement[106,120]
              argument: CallExpression[113,119]
                callee: Identifier[113,117] name="test"
  body[2]: ExpressionStatement[127,136]
    expression: CallExpression[127,135]
      callee: MemberExpression[127,133] computed
        object: Identifier[127,130] name="run"
        property: Literal[131,132] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function test() {
  for (var i = 0; i < 2; i++) {}
  console.log("test", i);
}
var run =
  [
    function() {
      return test();
    }
  ];
run[0]();
```

## prints {"mode":"minify"}: code

```
function test(){for(var i=0;i<2;i++){}console.log("test",i)}var run=[function(){return test()}];run[0]();
```

## prints {"mode":"minify","compress":{"toplevel":true},"ecma":2020,"mangle":false}: code

```
[function(){for(var i=0;i<2;i++);console.log(`test`,i)}][0]();
```

## prints {"mode":"copy"}: code

```
function test() {
	for (var i = 0; i < 2; i++) {}
	console.log("test", i);
}
var run = [
	function () {
		return test();
	}
];
run[0]();

```
