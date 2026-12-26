## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] var[18,21] name[22,23] ;[23,24] function[26,34] name[35,40] ([40,41] )[41,42] {[43,44] name[47,48] &&[49,51] name[52,59] .[59,60] name[60,63] ([63,64] name[64,65] )[65,66] ;[66,67] }[69,70] name[72,77] ([77,78] name[78,79] =[80,81] num[82,83] )[83,84] ;[84,85] }[86,87] name[88,91] ([91,92] )[92,93] ;[93,94] end=95
```

## parses: tree

```
Program[0,95] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,12] name="run"
    body: BlockStatement[15,87]
      body[0]: VariableDeclaration[18,24] kind="var"
        declarations: VariableDeclarator[22,23]
          id: Identifier[22,23] name="a"
      body[1]: FunctionDeclaration[26,70]
        id: Identifier[35,40] name="visit"
        body: BlockStatement[43,70]
          body: ExpressionStatement[47,67]
            expression: LogicalExpression[47,66] operator="&&"
              left: Identifier[47,48] name="a"
              right: CallExpression[52,66]
                callee: MemberExpression[52,63]
                  object: Identifier[52,59] name="console"
                  property: Identifier[60,63] name="log"
                arguments: Identifier[64,65] name="a"
      body[2]: ExpressionStatement[72,85]
        expression: CallExpression[72,84]
          callee: Identifier[72,77] name="visit"
          arguments: AssignmentExpression[78,83] operator="="
            left: Identifier[78,79] name="a"
            right: Literal[82,83] value=1 raw="1"
  body[1]: ExpressionStatement[88,94]
    expression: CallExpression[88,93]
      callee: Identifier[88,91] name="run"
```

## prints {"mode":"beautify"}: code

```
function run() {
  var a;
  function visit() {
    a && console.log(a);
  }
  visit(a = 1);
}
run();
```

## prints {"mode":"minify"}: code

```
function run(){var a;function visit(){a&&console.log(a)}visit(a=1)}run();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function run(){console.log(1)}run();
```

## prints {"mode":"copy"}: code

```
function run() {
	var a;
	function visit() {
		a && console.log(a);
	}
	visit(a = 1);
}
run();

```
