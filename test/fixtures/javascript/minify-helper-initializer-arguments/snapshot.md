## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,23] ;[23,24] function[26,34] name[35,40] ([40,41] )[41,42] {[43,44] name[47,54] .[54,55] name[55,58] ([58,59] name[59,68] .[68,69] name[69,75] ,[75,76] name[77,78] )[78,79] ;[79,80] }[82,83] name[85,90] ([90,91] name[91,92] =[93,94] num[95,96] )[96,97] ;[97,98] }[99,100] name[101,104] ([104,105] )[105,106] ;[106,107] name[108,111] ([111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: FunctionDeclaration[0,100]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,100]
      body[0]: VariableDeclaration[18,24] kind="var"
        declarations: VariableDeclarator[22,23]
          id: Identifier[22,23] name="a"
      body[1]: FunctionDeclaration[26,83]
        id: Identifier[35,40] name="visit"
        body: BlockStatement[43,83]
          body: ExpressionStatement[47,80]
            expression: CallExpression[47,79]
              callee: MemberExpression[47,58]
                object: Identifier[47,54] name="console"
                property: Identifier[55,58] name="log"
              arguments[0]: MemberExpression[59,75]
                object: Identifier[59,68] name="arguments"
                property: Identifier[69,75] name="length"
              arguments[1]: Identifier[77,78] name="a"
      body[2]: ExpressionStatement[85,98]
        expression: CallExpression[85,97]
          callee: Identifier[85,90] name="visit"
          arguments: AssignmentExpression[91,96] operator="="
            left: Identifier[91,92] name="a"
            right: Literal[95,96] value=1 raw="1"
  body[1]: ExpressionStatement[101,107]
    expression: CallExpression[101,106]
      callee: Identifier[101,104] name="run"
  body[2]: ExpressionStatement[108,114]
    expression: CallExpression[108,113]
      callee: Identifier[108,111] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var a;
  function visit() {
    console.log(arguments.length, a);
  }
  visit(a = 1);
}
run();
run();
```

## prints {"mode":"minify"}: code

```
function run(){var a;function visit(){console.log(arguments.length,a)}visit(a=1)}run();run();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function run(){var a;!function(){console.log(arguments.length,a)}(a=1)}run();run();
```

## prints {"mode":"copy"}: code

```
function run() {
	var a;
	function visit() {
		console.log(arguments.length, a);
	}
	visit(a = 1);
}
run();
run();

```
