## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10] ;[10,11] var[12,15] name[16,17] =[18,19] ([20,21] function[21,29] ([30,31] name[31,32] ,[32,33] name[34,35] )[35,36] {[37,38] return[40,46] ++/--[47,49] name[49,50] +/-[51,52] ([53,54] ([54,55] num[55,56] ?[57,58] name[59,60] :[61,62] name[63,64] )[64,65] ?[66,67] ([68,69] +/-[69,70] num[70,71] ==/!=/===/!==[72,74] num[75,76] )[76,77] </>/<=/>=[78,79] +/-[80,81] num[81,82] +/-[83,84] num[85,86] &&[87,89] ([90,91] ([91,92] name[92,93] &&[94,96] ([97,98] num[98,100]=0 .[100,101] name[101,102] =[103,104] num[105,106] )[106,107] )[107,108] ||[109,111] num[112,113] )[113,114] :[115,116] num[117,118] )[118,119] ;[119,120] }[121,122] )[122,123] ([123,124] num[124,125] ,[125,126] +/-[127,128] num[128,129] )[129,130] ;[130,131] name[132,139] .[139,140] name[140,143] ([143,144] name[144,145] ,[145,146] name[147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="b"
      init: Literal[8,10] value=10 raw="10"
  body[1]: VariableDeclaration[12,131] kind="var"
    declarations: VariableDeclarator[16,130]
      id: Identifier[16,17] name="p"
      init: CallExpression[20,130]
        callee: FunctionExpression[21,122]
          params[0]: Identifier[31,32] name="a"
          params[1]: Identifier[34,35] name="x"
          body: BlockStatement[37,122]
            body: ReturnStatement[40,120]
              argument: BinaryExpression[47,119] operator="+"
                left: UpdateExpression[47,50] prefix operator="--"
                  argument: Identifier[49,50] name="b"
                right: ConditionalExpression[54,118]
                  test: ConditionalExpression[55,64]
                    test: Literal[55,56] value=0 raw="0"
                    consequent: Identifier[59,60] name="a"
                    alternate: Identifier[63,64] name="b"
                  consequent: LogicalExpression[68,114] operator="&&"
                    left: BinaryExpression[68,86] operator="<"
                      left: BinaryExpression[69,76] operator="!="
                        left: UnaryExpression[69,71] prefix operator="-"
                          argument: Literal[70,71] value=0 raw="0"
                        right: Literal[75,76] value=0 raw="0"
                      right: BinaryExpression[80,86] operator="+"
                        left: UnaryExpression[80,82] prefix operator="-"
                          argument: Literal[81,82] value=0 raw="0"
                        right: Literal[85,86] value=3 raw="3"
                    right: LogicalExpression[91,113] operator="||"
                      left: LogicalExpression[92,107] operator="&&"
                        left: Identifier[92,93] name="x"
                        right: AssignmentExpression[98,106] operator="="
                          left: MemberExpression[98,102]
                            object: Literal[98,100] value=0 raw="0."
                            property: Identifier[101,102] name="c"
                          right: Literal[105,106] value=0 raw="0"
                      right: Literal[112,113] value=0 raw="0"
                  alternate: Literal[117,118] value=0 raw="0"
        arguments[0]: Literal[124,125] value=0 raw="0"
        arguments[1]: UnaryExpression[127,129] prefix operator="-"
          argument: Literal[128,129] value=3 raw="3"
  body[2]: ExpressionStatement[132,150]
    expression: CallExpression[132,149]
      callee: MemberExpression[132,143]
        object: Identifier[132,139] name="console"
        property: Identifier[140,143] name="log"
      arguments[0]: Identifier[144,145] name="b"
      arguments[1]: Identifier[147,148] name="p"
```

## prints {"mode":"beautify"}: code

```
var b = 10;
var p =
  function (a, x) {
    return --b +
      ((0 ? a : b) ? (-0 != 0) < -0 + 3 && (x && ((0).c = 0) || 0) : 0);
  }(0, -3);
console.log(b, p);
```

## prints {"mode":"minify"}: code

```
var b=10;var p=function(a,x){return--b+((0?a:b)?(-0!=0)<-0+3&&(x&&((0).c=0)||0):0)}(0,-3);console.log(b,p);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var b=10,p=function(x){return--b+(b?(x&&((0).c=0),0):0)}(-3);console.log(b,p);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=10,p=function(n){return--b+(b?(n&&((0).c=0),0):0)}(-3);console.log(b,p);
```

## prints {"mode":"copy"}: code

```
var b = 10;
var p = (function (a, x) {
	return --b + ((0 ? a : b) ? (-0 != 0) < -0 + 3 && ((x && (0..c = 0)) || 0) : 0);
})(0, -3);
console.log(b, p);

```
