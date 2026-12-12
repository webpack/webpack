## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,24] ([24,25] )[25,26] {[27,28] name[30,31] ++/--[31,33] ;[33,34] return[36,42] num[43,44] ;[44,45] }[46,47] for[48,51] ([52,53] var[53,56] name[57,58] in[59,61] {[62,63] }[63,64] )[64,65] {[66,67] for[69,72] ([73,74] var[74,77] name[78,79] =[80,81] num[82,83] ;[83,84] name[85,89] ([89,90] )[90,91] ,[91,92] num[93,94] ;[94,95] )[96,97] ;[97,98] }[99,100] if[101,103] ([104,105] name[105,106] )[106,107] {[108,109] for[111,114] ([115,116] var[116,119] name[120,121] =[122,123] num[124,125] ;[125,126] name[127,131] ([131,132] )[132,133] ,[133,134] num[135,136] ;[136,137] )[138,139] ;[139,140] }[141,142] else[143,147] name[148,155] .[155,156] name[156,159] ([159,160] string[160,166|161,165]="else" )[166,167] ;[167,168] name[169,176] .[176,177] name[177,180] ([180,181] name[181,182] )[182,183] ;[183,184] end=185
```

## parses: tree

```
Program[0,185] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,47]
    id: Identifier[20,24] name="bump"
    body: BlockStatement[27,47]
      body[0]: ExpressionStatement[30,34]
        expression: UpdateExpression[30,33] operator="++"
          argument: Identifier[30,31] name="c"
      body[1]: ReturnStatement[36,45]
        argument: Literal[43,44] value=0 raw="0"
  body[2]: ForInStatement[48,100]
    left: VariableDeclaration[53,58] kind="var"
      declarations: VariableDeclarator[57,58]
        id: Identifier[57,58] name="k"
    right: ObjectExpression[62,64]
    body: BlockStatement[66,100]
      body: ForStatement[69,98]
        init: VariableDeclaration[74,83] kind="var"
          declarations: VariableDeclarator[78,83]
            id: Identifier[78,79] name="b"
            init: Literal[82,83] value=5 raw="5"
        test: SequenceExpression[85,94]
          expressions[0]: CallExpression[85,91]
            callee: Identifier[85,89] name="bump"
          expressions[1]: Literal[93,94] value=0 raw="0"
        body: EmptyStatement[97,98]
  body[3]: IfStatement[101,168]
    test: Identifier[105,106] name="c"
    consequent: BlockStatement[108,142]
      body: ForStatement[111,140]
        init: VariableDeclaration[116,125] kind="var"
          declarations: VariableDeclarator[120,125]
            id: Identifier[120,121] name="d"
            init: Literal[124,125] value=5 raw="5"
        test: SequenceExpression[127,136]
          expressions[0]: CallExpression[127,133]
            callee: Identifier[127,131] name="bump"
          expressions[1]: Literal[135,136] value=0 raw="0"
        body: EmptyStatement[139,140]
    alternate: ExpressionStatement[148,168]
      expression: CallExpression[148,167]
        callee: MemberExpression[148,159]
          object: Identifier[148,155] name="console"
          property: Identifier[156,159] name="log"
        arguments: Literal[160,166] value="else" raw="\"else\""
  body[4]: ExpressionStatement[169,184]
    expression: CallExpression[169,183]
      callee: MemberExpression[169,180]
        object: Identifier[169,176] name="console"
        property: Identifier[177,180] name="log"
      arguments: Identifier[181,182] name="c"
```

## prints {"mode":"beautify"}: code

```
var c = 0;
function bump() {
  c++;
  return 0;
}
for (var k in {}) {
  for (var b = 5; bump(), 0;) ;
}
if (c) {
  for (var d = 5; bump(), 0;) ;
} else console.log("else");
console.log(c);
```

## prints {"mode":"minify"}: code

```
var c=0;function bump(){c++;return 0}for(var k in{}){for(var b=5;bump(),0;);}if(c){for(var d=5;bump(),0;);}else console.log("else");console.log(c);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=0;function bump(){return c++,0}for(var k in{}){var b=5;bump()}if(c){var d=5;bump()}else console.log("else");console.log(c);
```

## prints {"mode":"copy"}: code

```
var c = 0;
function bump() {
	c++;
	return 0;
}
for (var k in {}) {
	for (var b = 5; bump(), 0; );
}
if (c) {
	for (var d = 5; bump(), 0; );
} else console.log("else");
console.log(c);

```
