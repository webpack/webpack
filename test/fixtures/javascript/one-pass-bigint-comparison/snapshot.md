## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,10]=1n ;[10,11] name[12,19] .[19,20] name[20,23] ([23,24] num[24,26]=1n ==/!=/===/!==[27,29] num[30,31] ,[31,32] num[33,35]=1n ==/!=/===/!==[36,39] num[40,41] ,[41,42] num[43,45]=1n </>/<=/>=[46,47] num[48,49] ,[49,50] string[51,54|52,53]="1" ==/!=/===/!==[55,57] num[58,60]=1n ,[60,61] num[62,64]=2n </>/<=/>=[65,66] num[67,69]=1n ,[69,70] num[71,73]=1n ==/!=/===/!==[74,76] void[77,81] num[82,83] )[83,84] ;[84,85] name[86,93] .[93,94] name[94,97] ([97,98] num[98,100]=1n ==/!=/===/!==[101,104] null[105,109] ,[109,110] +/-[111,112] num[112,114]=1n </>/<=/>=[115,116] +/-[117,118] num[118,120]=0n ,[120,121] num[122,124]=1n ==/!=/===/!==[125,127] string[128,131|129,130]="x" ,[131,132] num[133,135]=1n </>/<=/>=[136,137] string[138,141|139,140]="x" ,[141,142] num[143,145]=1n ==/!=/===/!==[146,149] num[150,152]=1n ,[152,153] num[154,156]=2n </>/<=/>=[157,159] num[160,162]=3n )[162,163] ;[163,164] name[165,172] .[172,173] name[173,176] ([176,177] name[177,178] ==/!=/===/!==[179,182] num[183,185]=1n ,[185,186] num[187,189]=1n ==/!=/===/!==[190,192] name[193,194] ,[194,195] ([196,197] name[197,198] =[199,200] num[201,203]=2n )[203,204] ==/!=/===/!==[205,208] num[209,211]=2n ,[211,212] name[213,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] +/-[229,230] num[230,231] ==/!=/===/!==[232,235] +/-[236,237] num[237,239]=1n ?[240,241] string[242,248|243,247]="PASS" :[249,250] string[251,257|252,256]="FAIL" )[257,258] ;[258,259] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=1n raw="1n"
  body[1]: ExpressionStatement[12,85]
    expression: CallExpression[12,84]
      callee: MemberExpression[12,23]
        object: Identifier[12,19] name="console"
        property: Identifier[20,23] name="log"
      arguments[0]: BinaryExpression[24,31] operator="=="
        left: Literal[24,26] value=1n raw="1n"
        right: Literal[30,31] value=1 raw="1"
      arguments[1]: BinaryExpression[33,41] operator="==="
        left: Literal[33,35] value=1n raw="1n"
        right: Literal[40,41] value=1 raw="1"
      arguments[2]: BinaryExpression[43,49] operator="<"
        left: Literal[43,45] value=1n raw="1n"
        right: Literal[48,49] value=2 raw="2"
      arguments[3]: BinaryExpression[51,60] operator="=="
        left: Literal[51,54] value="1" raw="\"1\""
        right: Literal[58,60] value=1n raw="1n"
      arguments[4]: BinaryExpression[62,69] operator=">"
        left: Literal[62,64] value=2n raw="2n"
        right: Literal[67,69] value=1n raw="1n"
      arguments[5]: BinaryExpression[71,83] operator="=="
        left: Literal[71,73] value=1n raw="1n"
        right: UnaryExpression[77,83] prefix operator="void"
          argument: Literal[82,83] value=0 raw="0"
  body[2]: ExpressionStatement[86,164]
    expression: CallExpression[86,163]
      callee: MemberExpression[86,97]
        object: Identifier[86,93] name="console"
        property: Identifier[94,97] name="log"
      arguments[0]: BinaryExpression[98,109] operator="!=="
        left: Literal[98,100] value=1n raw="1n"
        right: Literal[105,109] raw="null"
      arguments[1]: BinaryExpression[111,120] operator="<"
        left: UnaryExpression[111,114] prefix operator="-"
          argument: Literal[112,114] value=1n raw="1n"
        right: UnaryExpression[117,120] prefix operator="-"
          argument: Literal[118,120] value=0n raw="0n"
      arguments[2]: BinaryExpression[122,131] operator="=="
        left: Literal[122,124] value=1n raw="1n"
        right: Literal[128,131] value="x" raw="\"x\""
      arguments[3]: BinaryExpression[133,141] operator="<"
        left: Literal[133,135] value=1n raw="1n"
        right: Literal[138,141] value="x" raw="\"x\""
      arguments[4]: BinaryExpression[143,152] operator="==="
        left: Literal[143,145] value=1n raw="1n"
        right: Literal[150,152] value=1n raw="1n"
      arguments[5]: BinaryExpression[154,162] operator=">="
        left: Literal[154,156] value=2n raw="2n"
        right: Literal[160,162] value=3n raw="3n"
  body[3]: ExpressionStatement[165,216]
    expression: CallExpression[165,215]
      callee: MemberExpression[165,176]
        object: Identifier[165,172] name="console"
        property: Identifier[173,176] name="log"
      arguments[0]: BinaryExpression[177,185] operator="==="
        left: Identifier[177,178] name="x"
        right: Literal[183,185] value=1n raw="1n"
      arguments[1]: BinaryExpression[187,194] operator="!="
        left: Literal[187,189] value=1n raw="1n"
        right: Identifier[193,194] name="x"
      arguments[2]: BinaryExpression[196,211] operator="==="
        left: AssignmentExpression[197,203] operator="="
          left: Identifier[197,198] name="x"
          right: Literal[201,203] value=2n raw="2n"
        right: Literal[209,211] value=2n raw="2n"
      arguments[3]: Identifier[213,214] name="x"
  body[4]: ExpressionStatement[217,259]
    expression: CallExpression[217,258]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: ConditionalExpression[229,257]
        test: BinaryExpression[229,239] operator="!=="
          left: UnaryExpression[229,231] prefix operator="-"
            argument: Literal[230,231] value=1 raw="1"
          right: UnaryExpression[236,239] prefix operator="-"
            argument: Literal[237,239] value=1n raw="1n"
        consequent: Literal[242,248] value="PASS" raw="\"PASS\""
        alternate: Literal[251,257] value="FAIL" raw="\"FAIL\""
```

## prints {"mode":"beautify"}: code

```
var x = 1n;
console.log(1n == 1, 1n === 1, 1n < 2, "1" == 1n, 2n > 1n, 1n == void 0);
console.log(1n !== null, -1n < -0n, 1n == "x", 1n < "x", 1n === 1n, 2n >= 3n);
console.log(x === 1n, 1n != x, (x = 2n) === 2n, x);
console.log(-1 !== -1n ? "PASS" : "FAIL");
```

## prints {"mode":"minify"}: code

```
var x=1n;console.log(1n==1,1n===1,1n<2,"1"==1n,2n>1n,1n==void 0);console.log(1n!==null,-1n<-0n,1n=="x",1n<"x",1n===1n,2n>=3n);console.log(x===1n,1n!=x,(x=2n)===2n,x);console.log(-1!==-1n?"PASS":"FAIL");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var x=1n;console.log(!0,!1,!0,!0,!0,!1),console.log(!0,!0,!1,!1,!0,!1),console.log(x===1n,1n!=x,(x=2n)===2n,x),console.log("PASS");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x=1n;console.log(!0,!1,!0,!0,!0,!1),console.log(!0,!0,!1,!1,!0,!1),console.log(x===1n,1n!=x,(x=2n)===2n,x),console.log("PASS");
```

## prints {"mode":"copy"}: code

```
var x = 1n;
console.log(1n == 1, 1n === 1, 1n < 2, "1" == 1n, 2n > 1n, 1n == void 0);
console.log(1n !== null, -1n < -0n, 1n == "x", 1n < "x", 1n === 1n, 2n >= 3n);
console.log(x === 1n, 1n != x, (x = 2n) === 2n, x);
console.log(-1 !== -1n ? "PASS" : "FAIL");

```
