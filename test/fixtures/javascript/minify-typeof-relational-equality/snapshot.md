## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,16] ;[16,17] var[18,21] name[22,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] string[43,52|44,51]="defined" ,[52,53] false[54,59] ==/!=/===/!==[60,63] ([64,65] typeof[65,71] name[72,77] </>/<=/>=[78,79] string[80,83|81,82]="u" )[83,84] )[84,85] ;[85,86] name[87,94] .[94,95] name[95,98] ([98,99] string[99,110|100,109]="undefined" ,[110,111] true[112,116] ==/!=/===/!==[117,120] ([121,122] typeof[122,128] name[129,136] </>/<=/>=[137,138] string[139,142|140,141]="u" )[142,143] )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] string[158,168|159,167]="reversed" ,[168,169] false[170,175] ==/!=/===/!==[176,179] ([180,181] string[181,184|182,183]="u" </>/<=/>=[185,186] typeof[187,193] name[194,199] )[199,200] )[200,201] ;[201,202] name[203,210] .[210,211] name[211,214] ([214,215] string[215,223|216,222]="before" ,[223,224] true[225,229] ==/!=/===/!==[230,233] ([234,235] typeof[235,241] name[242,247] </>/<=/>=[248,249] string[250,253|251,252]="u" )[253,254] )[254,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] string[269,278|270,277]="negated" ,[278,279] !/~[280,281] ([281,282] ([282,283] name[283,288] ??[289,291] num[292,294] )[294,295] ==/!=/===/!==[296,299] ([300,301] typeof[301,307] name[308,313] </>/<=/>=[314,315] string[316,319|317,318]="u" )[319,320] )[320,321] )[321,322] ;[322,323] name[324,331] .[331,332] name[332,335] ([335,336] string[336,343|337,342]="outer" ,[343,344] num[345,346] +/-[347,348] ([349,350] typeof[350,356] name[357,362] </>/<=/>=[363,364] string[365,368|366,367]="u" )[368,369] )[369,370] ;[370,371] name[372,379] .[379,380] name[380,383] ([383,384] string[384,396|385,395]="undeclared" ,[396,397] true[398,402] ==/!=/===/!==[403,406] ([407,408] typeof[408,414] name[415,421] </>/<=/>=[422,423] string[424,427|425,426]="u" )[427,428] )[428,429] ;[429,430] end=431
```

## parses: tree

```
Program[0,431] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,9] name="value"
      init: Literal[12,16] value=1000 raw="1000"
  body[1]: VariableDeclaration[18,30] kind="var"
    declarations: VariableDeclarator[22,29]
      id: Identifier[22,29] name="missing"
  body[2]: ExpressionStatement[31,86]
    expression: CallExpression[31,85]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments[0]: Literal[43,52] value="defined" raw="\"defined\""
      arguments[1]: BinaryExpression[54,84] operator="==="
        left: Literal[54,59] value=false raw="false"
        right: BinaryExpression[65,83] operator=">"
          left: UnaryExpression[65,77] prefix operator="typeof"
            argument: Identifier[72,77] name="value"
          right: Literal[80,83] value="u" raw="\"u\""
  body[3]: ExpressionStatement[87,145]
    expression: CallExpression[87,144]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments[0]: Literal[99,110] value="undefined" raw="\"undefined\""
      arguments[1]: BinaryExpression[112,143] operator="==="
        left: Literal[112,116] value=true raw="true"
        right: BinaryExpression[122,142] operator=">"
          left: UnaryExpression[122,136] prefix operator="typeof"
            argument: Identifier[129,136] name="missing"
          right: Literal[139,142] value="u" raw="\"u\""
  body[4]: ExpressionStatement[146,202]
    expression: CallExpression[146,201]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments[0]: Literal[158,168] value="reversed" raw="\"reversed\""
      arguments[1]: BinaryExpression[170,200] operator="==="
        left: Literal[170,175] value=false raw="false"
        right: BinaryExpression[181,199] operator="<"
          left: Literal[181,184] value="u" raw="\"u\""
          right: UnaryExpression[187,199] prefix operator="typeof"
            argument: Identifier[194,199] name="value"
  body[5]: ExpressionStatement[203,256]
    expression: CallExpression[203,255]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: Literal[215,223] value="before" raw="\"before\""
      arguments[1]: BinaryExpression[225,254] operator="==="
        left: Literal[225,229] value=true raw="true"
        right: BinaryExpression[235,253] operator="<"
          left: UnaryExpression[235,247] prefix operator="typeof"
            argument: Identifier[242,247] name="value"
          right: Literal[250,253] value="u" raw="\"u\""
  body[6]: ExpressionStatement[257,323]
    expression: CallExpression[257,322]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments[0]: Literal[269,278] value="negated" raw="\"negated\""
      arguments[1]: UnaryExpression[280,321] prefix operator="!"
        argument: BinaryExpression[282,320] operator="==="
          left: LogicalExpression[283,294] operator="??"
            left: Identifier[283,288] name="value"
            right: Literal[292,294] value=16 raw="16"
          right: BinaryExpression[301,319] operator=">"
            left: UnaryExpression[301,313] prefix operator="typeof"
              argument: Identifier[308,313] name="value"
            right: Literal[316,319] value="u" raw="\"u\""
  body[7]: ExpressionStatement[324,371]
    expression: CallExpression[324,370]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments[0]: Literal[336,343] value="outer" raw="\"outer\""
      arguments[1]: BinaryExpression[345,369] operator="+"
        left: Literal[345,346] value=1 raw="1"
        right: BinaryExpression[350,368] operator=">"
          left: UnaryExpression[350,362] prefix operator="typeof"
            argument: Identifier[357,362] name="value"
          right: Literal[365,368] value="u" raw="\"u\""
  body[8]: ExpressionStatement[372,430]
    expression: CallExpression[372,429]
      callee: MemberExpression[372,383]
        object: Identifier[372,379] name="console"
        property: Identifier[380,383] name="log"
      arguments[0]: Literal[384,396] value="undeclared" raw="\"undeclared\""
      arguments[1]: BinaryExpression[398,428] operator="==="
        left: Literal[398,402] value=true raw="true"
        right: BinaryExpression[408,427] operator=">"
          left: UnaryExpression[408,421] prefix operator="typeof"
            argument: Identifier[415,421] name="absent"
          right: Literal[424,427] value="u" raw="\"u\""
```

## prints {"mode":"beautify"}: code

```
var value = 1e3;
var missing;
console.log("defined", false === typeof value > "u");
console.log("undefined", true === typeof missing > "u");
console.log("reversed", false === "u" < typeof value);
console.log("before", true === typeof value < "u");
console.log("negated", !((value ?? 16) === typeof value > "u"));
console.log("outer", 1 + (typeof value > "u"));
console.log("undeclared", true === typeof absent > "u");
```

## prints {"mode":"minify"}: code

```
var value=1e3;var missing;console.log("defined",false===typeof value>"u");console.log("undefined",true===typeof missing>"u");console.log("reversed",false==="u"<typeof value);console.log("before",true===typeof value<"u");console.log("negated",!((value??16)===typeof value>"u"));console.log("outer",1+(typeof value>"u"));console.log("undeclared",true===typeof absent>"u");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var value=1e3,missing;console.log("defined",typeof value<"u"),console.log("undefined",typeof missing>"u"),console.log("reversed",typeof value<"u"),console.log("before",typeof value<"u"),console.log("negated",(value??16)!==typeof value>"u"),console.log("outer",1+(typeof value>"u")),console.log("undeclared",typeof absent>"u");
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":true,"toplevel":true}: code

```
console.log("defined",!0),console.log("undefined",!0),console.log("reversed",!0),console.log("before",!0),console.log("negated",!0),console.log("outer",1),console.log("undeclared",typeof absent>"u");
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"semicolons":false}}: code

```
var value=1e3,missing
console.log("defined",typeof value<"u"),console.log("undefined",typeof missing>"u"),console.log("reversed",typeof value<"u"),console.log("before",typeof value<"u"),console.log("negated",(value??16)!==typeof value>"u"),console.log("outer",1+(typeof value>"u")),console.log("undeclared",typeof absent>"u")

```

## prints {"mode":"copy"}: code

```
var value = 1000;
var missing;
console.log("defined", false === (typeof value > "u"));
console.log("undefined", true === (typeof missing > "u"));
console.log("reversed", false === ("u" < typeof value));
console.log("before", true === (typeof value < "u"));
console.log("negated", !((value ?? 16) === (typeof value > "u")));
console.log("outer", 1 + (typeof value > "u"));
console.log("undeclared", true === (typeof absent > "u"));

```

## prints {"mode":"minify","compress":{"toplevel":true},"module":true,"mangle":false}: code

```
console.log("defined",!0),console.log("undefined",!0),console.log("reversed",!0),console.log("before",!0),console.log("negated",!0),console.log("outer",1),console.log("undeclared",typeof absent>"u");
```
