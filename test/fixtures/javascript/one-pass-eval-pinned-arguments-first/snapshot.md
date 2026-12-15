## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] ([11,12] function[12,20] ([21,22] name[22,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] name[40,41] )[41,42] ;[42,43] }[44,45] )[45,46] ([46,47] name[47,48] ,[48,49] name[50,54] ([54,55] string[55,62|56,61]="p = 2" )[62,63] )[63,64] ;[64,65] function[66,74] name[75,76] ([76,77] )[77,78] {[79,80] var[82,85] name[86,87] =[88,89] num[90,91] ;[91,92] ([94,95] function[95,103] ([104,105] name[105,106] )[106,107] {[108,109] name[112,119] .[119,120] name[120,123] ([123,124] name[124,125] )[125,126] ;[126,127] }[129,130] )[130,131] ([131,132] name[132,133] ,[133,134] name[135,139] ([139,140] string[140,147|141,146]="q = 2" )[147,148] )[148,149] ;[149,150] }[151,152] name[153,154] ([154,155] )[155,156] ;[156,157] function[158,166] name[167,168] ([168,169] )[169,170] {[171,172] var[174,177] name[178,179] =[180,181] num[182,183] ,[183,184] name[187,188] =[189,190] {[191,192] }[192,193] ;[193,194] with[196,200] ([201,202] name[202,203] )[203,204] {[205,206] ([209,210] function[210,218] ([219,220] name[220,221] )[221,222] {[223,224] name[228,235] .[235,236] name[236,239] ([239,240] name[240,241] )[241,242] ;[242,243] }[246,247] )[247,248] ([248,249] name[249,250] ,[250,251] ([252,253] name[253,254] .[254,255] name[255,256] =[257,258] num[259,260] )[260,261] )[261,262] ;[262,263] }[265,266] }[267,268] name[269,270] ([270,271] )[271,272] ;[272,273] end=274
```

## parses: tree

```
Program[0,274] sourceType="script"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="p"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,65]
    expression: CallExpression[11,64]
      callee: FunctionExpression[12,45]
        params: Identifier[22,23] name="x"
        body: BlockStatement[25,45]
          body: ExpressionStatement[28,43]
            expression: CallExpression[28,42]
              callee: MemberExpression[28,39]
                object: Identifier[28,35] name="console"
                property: Identifier[36,39] name="log"
              arguments: Identifier[40,41] name="x"
      arguments[0]: Identifier[47,48] name="p"
      arguments[1]: CallExpression[50,63]
        callee: Identifier[50,54] name="eval"
        arguments: Literal[55,62] value="p = 2" raw="\"p = 2\""
  body[2]: FunctionDeclaration[66,152]
    id: Identifier[75,76] name="f"
    body: BlockStatement[79,152]
      body[0]: VariableDeclaration[82,92] kind="var"
        declarations: VariableDeclarator[86,91]
          id: Identifier[86,87] name="q"
          init: Literal[90,91] value=1 raw="1"
      body[1]: ExpressionStatement[94,150]
        expression: CallExpression[94,149]
          callee: FunctionExpression[95,130]
            params: Identifier[105,106] name="x"
            body: BlockStatement[108,130]
              body: ExpressionStatement[112,127]
                expression: CallExpression[112,126]
                  callee: MemberExpression[112,123]
                    object: Identifier[112,119] name="console"
                    property: Identifier[120,123] name="log"
                  arguments: Identifier[124,125] name="x"
          arguments[0]: Identifier[132,133] name="q"
          arguments[1]: CallExpression[135,148]
            callee: Identifier[135,139] name="eval"
            arguments: Literal[140,147] value="q = 2" raw="\"q = 2\""
  body[3]: ExpressionStatement[153,157]
    expression: CallExpression[153,156]
      callee: Identifier[153,154] name="f"
  body[4]: FunctionDeclaration[158,268]
    id: Identifier[167,168] name="h"
    body: BlockStatement[171,268]
      body[0]: VariableDeclaration[174,194] kind="var"
        declarations[0]: VariableDeclarator[178,183]
          id: Identifier[178,179] name="s"
          init: Literal[182,183] value=1 raw="1"
        declarations[1]: VariableDeclarator[187,193]
          id: Identifier[187,188] name="o"
          init: ObjectExpression[191,193]
      body[1]: WithStatement[196,266]
        object: Identifier[202,203] name="o"
        body: BlockStatement[205,266]
          body: ExpressionStatement[209,263]
            expression: CallExpression[209,262]
              callee: FunctionExpression[210,247]
                params: Identifier[220,221] name="x"
                body: BlockStatement[223,247]
                  body: ExpressionStatement[228,243]
                    expression: CallExpression[228,242]
                      callee: MemberExpression[228,239]
                        object: Identifier[228,235] name="console"
                        property: Identifier[236,239] name="log"
                      arguments: Identifier[240,241] name="x"
              arguments[0]: Identifier[249,250] name="s"
              arguments[1]: AssignmentExpression[253,260] operator="="
                left: MemberExpression[253,256]
                  object: Identifier[253,254] name="o"
                  property: Identifier[255,256] name="s"
                right: Literal[259,260] value=2 raw="2"
  body[5]: ExpressionStatement[269,273]
    expression: CallExpression[269,272]
      callee: Identifier[269,270] name="h"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (15:1)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var p=1;(function(x){console.log(x)})(p,eval("p = 2"));function f(){var q=1;(function(x){console.log(x)})(q,eval("q = 2"))}f();function h(){var s=1,o={};with(o)(function(x){console.log(x)})(s,o.s=2)}h();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var p=1;(function(x){console.log(x)})(p,eval("p = 2"));function f(){var q=1;(function(x){console.log(x)})(q,eval("q = 2"))}f();function h(){var s=1,o={};with(o)(function(x){console.log(x)})(s,o.s=2)}h();
```
