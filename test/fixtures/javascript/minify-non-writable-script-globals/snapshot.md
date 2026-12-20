## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] num[15,16] ;[16,17] name[18,26] =[27,28] num[29,30] ;[30,31] if[32,34] ([35,36] name[36,44] )[44,45] name[46,53] .[53,54] name[54,57] ([57,58] string[58,63|59,62]="ran" )[63,64] ;[64,65] var[66,69] name[70,73] ;[73,74] name[75,78] =[79,80] num[81,82] ;[82,83] name[84,91] .[91,92] name[92,95] ([95,96] name[96,99] )[99,100] ;[100,101] var[102,105] name[106,115] ;[115,116] name[117,126] =[127,128] num[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,153] )[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,12] name="Infinity"
      init: Literal[15,16] value=1 raw="1"
  body[1]: ExpressionStatement[18,31]
    expression: AssignmentExpression[18,30] operator="="
      left: Identifier[18,26] name="Infinity"
      right: Literal[29,30] value=0 raw="0"
  body[2]: IfStatement[32,65]
    test: Identifier[36,44] name="Infinity"
    consequent: ExpressionStatement[46,65]
      expression: CallExpression[46,64]
        callee: MemberExpression[46,57]
          object: Identifier[46,53] name="console"
          property: Identifier[54,57] name="log"
        arguments: Literal[58,63] value="ran" raw="\"ran\""
  body[3]: VariableDeclaration[66,74] kind="var"
    declarations: VariableDeclarator[70,73]
      id: Identifier[70,73] name="NaN"
  body[4]: ExpressionStatement[75,83]
    expression: AssignmentExpression[75,82] operator="="
      left: Identifier[75,78] name="NaN"
      right: Literal[81,82] value=7 raw="7"
  body[5]: ExpressionStatement[84,101]
    expression: CallExpression[84,100]
      callee: MemberExpression[84,95]
        object: Identifier[84,91] name="console"
        property: Identifier[92,95] name="log"
      arguments: Identifier[96,99] name="NaN"
  body[6]: VariableDeclaration[102,116] kind="var"
    declarations: VariableDeclarator[106,115]
      id: Identifier[106,115] name="undefined"
  body[7]: ExpressionStatement[117,131]
    expression: AssignmentExpression[117,130] operator="="
      left: Identifier[117,126] name="undefined"
      right: Literal[129,130] value=7 raw="7"
  body[8]: ExpressionStatement[132,155]
    expression: CallExpression[132,154]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments: Identifier[144,153] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var Infinity = 1;
Infinity = 0;
if (Infinity) console.log("ran");
var NaN;
NaN = 7;
console.log(NaN);
var undefined;
undefined = 7;
console.log(undefined);
```

## prints {"mode":"minify"}: code

```
var Infinity=1;Infinity=0;if(Infinity)console.log("ran");var NaN;NaN=7;console.log(NaN);var undefined;undefined=7;console.log(undefined);
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"script"}: code

```
var Infinity=1;Infinity=0,Infinity&&console.log("ran");var NaN=7;console.log(NaN);var undefined=7;console.log(undefined);
```

## prints {"mode":"minify","compress":{"join_vars":false},"mangle":false,"sourceType":"script"}: code

```
var Infinity=1;Infinity=0,Infinity&&console.log("ran");var NaN;NaN=7,console.log(NaN);var undefined;undefined=7,console.log(undefined);
```

## prints {"mode":"copy"}: code

```
var Infinity = 1;
Infinity = 0;
if (Infinity) console.log("ran");
var NaN;
NaN = 7;
console.log(NaN);
var undefined;
undefined = 7;
console.log(undefined);

```
