## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] ;[11,12] var[13,16] name[17,18] =[19,20] num[21,23] ;[23,24] function[25,33] name[34,35] ([35,36] name[36,37] )[37,38] {[39,40] return[42,48] [[49,50] name[50,51] ,[51,52] name[53,54] ][54,55] ;[55,56] }[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,72] ([72,73] ([73,74] !/~[74,75] name[75,76] ?[77,78] ++/--[79,81] name[81,82] :[83,84] num[85,86] )[86,87] ?[88,89] false[90,95] :[96,97] num[98,99] )[99,100] ,[100,101] name[102,103] ([103,104] ([104,105] !/~[105,106] name[106,107] ?[108,109] ++/--[110,112] name[112,113] :[114,115] num[116,117] )[117,118] ?[119,120] false[121,126] :[127,128] num[129,130] )[130,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Literal[8,11] value=100 raw="100"
  body[1]: VariableDeclaration[13,24] kind="var"
    declarations: VariableDeclarator[17,23]
      id: Identifier[17,18] name="b"
      init: Literal[21,23] value=10 raw="10"
  body[2]: FunctionDeclaration[25,58]
    id: Identifier[34,35] name="g"
    params: Identifier[36,37] name="v"
    body: BlockStatement[39,58]
      body: ReturnStatement[42,56]
        argument: ArrayExpression[49,55]
          elements[0]: Identifier[50,51] name="v"
          elements[1]: Identifier[53,54] name="b"
  body[3]: ExpressionStatement[59,133]
    expression: CallExpression[59,132]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments[0]: CallExpression[71,100]
        callee: Identifier[71,72] name="g"
        arguments: ConditionalExpression[73,99]
          test: ConditionalExpression[74,86]
            test: UnaryExpression[74,76] prefix operator="~"
              argument: Identifier[75,76] name="a"
            consequent: UpdateExpression[79,82] prefix operator="--"
              argument: Identifier[81,82] name="b"
            alternate: Literal[85,86] value=0 raw="0"
          consequent: Literal[90,95] value=false raw="false"
          alternate: Literal[98,99] value=0 raw="0"
      arguments[1]: CallExpression[102,131]
        callee: Identifier[102,103] name="g"
        arguments: ConditionalExpression[104,130]
          test: ConditionalExpression[105,117]
            test: UnaryExpression[105,107] prefix operator="~"
              argument: Identifier[106,107] name="a"
            consequent: UpdateExpression[110,113] prefix operator="--"
              argument: Identifier[112,113] name="b"
            alternate: Literal[116,117] value=0 raw="0"
          consequent: Literal[121,126] value=false raw="false"
          alternate: Literal[129,130] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var a = 100;
var b = 10;
function g(v) {
  return [v, b];
}
console.log(g((~a ? --b : 0) ? false : 0), g((~a ? --b : 0) ? false : 1));
```

## prints {"mode":"minify"}: code

```
var a=100;var b=10;function g(v){return[v,b]}console.log(g((~a?--b:0)?false:0),g((~a?--b:0)?false:1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=100,b=10;function g(v){return[v,b]}console.log(g(!(~a&&--b)&&0),g(!(~a&&--b)&&1));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=100,b=10;function g(a){return[a,b]}console.log(g(!(~a&&--b)&&0),g(!(~a&&--b)&&1));
```

## prints {"mode":"copy"}: code

```
var a = 100;
var b = 10;
function g(v) {
	return [v, b];
}
console.log(g((~a ? --b : 0) ? false : 0), g((~a ? --b : 0) ? false : 1));

```
