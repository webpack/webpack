## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] var[11,14] name[15,16] =[17,18] num[19,20] ;[20,21] var[22,25] name[26,27] ;[27,28] if[29,31] ([32,33] !/~[33,34] ++/--[34,36] name[36,37] )[37,38] name[39,46] .[46,47] name[47,50] ([50,51] string[51,57|52,56]="zero" )[57,58] ;[58,59] name[60,61] =[62,63] !/~[64,65] ++/--[65,67] name[67,68] ;[68,69] name[70,77] .[77,78] name[78,81] ([81,82] name[82,83] ,[83,84] name[85,86] )[86,87] ;[87,88] name[89,90] =[91,92] name[93,94] </>/<=/>=[95,96] !/~[97,98] ++/--[98,100] name[100,101] ;[101,102] name[103,110] .[110,111] name[111,114] ([114,115] name[115,116] ,[116,117] name[118,119] )[119,120] ;[120,121] name[122,123] =[124,125] name[126,127] </>/<=/>=[128,129] ([130,131] !/~[131,132] ++/--[132,134] name[134,135] ?[136,137] num[138,139] :[140,141] num[142,143] )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] name[158,159] ,[159,160] name[161,162] )[162,163] ;[163,164] name[165,166] =[167,168] !/~[169,170] ([170,171] !/~[171,172] ++/--[172,174] name[174,175] )[175,176] ;[176,177] name[178,185] .[185,186] name[186,189] ([189,190] name[190,191] ,[191,192] name[193,194] )[194,195] ;[195,196] name[197,198] =[199,200] [[201,202] name[202,203] </>/<=/>=[204,205] !/~[206,207] ++/--[207,209] name[209,210] ,[210,211] name[212,213] </>/<=/>=[214,216] !/~[217,218] ++/--[218,220] name[220,221] ,[221,222] +/-[223,224] ++/--[225,227] name[227,228] ,[228,229] +/-[230,231] ++/--[232,234] name[234,235] ,[235,236] !/~[237,238] +/-[238,239] name[239,240] ][240,241] ;[241,242] name[243,250] .[250,251] name[251,254] ([254,255] name[255,256] .[256,257] name[257,261] ([261,262] )[262,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=0 raw="0"
  body[1]: VariableDeclaration[11,21] kind="var"
    declarations: VariableDeclarator[15,20]
      id: Identifier[15,16] name="b"
      init: Literal[19,20] value=3 raw="3"
  body[2]: VariableDeclaration[22,28] kind="var"
    declarations: VariableDeclarator[26,27]
      id: Identifier[26,27] name="x"
  body[3]: IfStatement[29,59]
    test: UnaryExpression[33,37] prefix operator="!"
      argument: UpdateExpression[34,37] prefix operator="--"
        argument: Identifier[36,37] name="b"
    consequent: ExpressionStatement[39,59]
      expression: CallExpression[39,58]
        callee: MemberExpression[39,50]
          object: Identifier[39,46] name="console"
          property: Identifier[47,50] name="log"
        arguments: Literal[51,57] value="zero" raw="\"zero\""
  body[4]: ExpressionStatement[60,69]
    expression: AssignmentExpression[60,68] operator="="
      left: Identifier[60,61] name="x"
      right: UnaryExpression[64,68] prefix operator="!"
        argument: UpdateExpression[65,68] prefix operator="--"
          argument: Identifier[67,68] name="b"
  body[5]: ExpressionStatement[70,88]
    expression: CallExpression[70,87]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments[0]: Identifier[82,83] name="x"
      arguments[1]: Identifier[85,86] name="b"
  body[6]: ExpressionStatement[89,102]
    expression: AssignmentExpression[89,101] operator="="
      left: Identifier[89,90] name="x"
      right: BinaryExpression[93,101] operator="<"
        left: Identifier[93,94] name="a"
        right: UnaryExpression[97,101] prefix operator="!"
          argument: UpdateExpression[98,101] prefix operator="--"
            argument: Identifier[100,101] name="b"
  body[7]: ExpressionStatement[103,121]
    expression: CallExpression[103,120]
      callee: MemberExpression[103,114]
        object: Identifier[103,110] name="console"
        property: Identifier[111,114] name="log"
      arguments[0]: Identifier[115,116] name="x"
      arguments[1]: Identifier[118,119] name="b"
  body[8]: ExpressionStatement[122,145]
    expression: AssignmentExpression[122,144] operator="="
      left: Identifier[122,123] name="x"
      right: BinaryExpression[126,144] operator="<"
        left: Identifier[126,127] name="a"
        right: ConditionalExpression[131,143]
          test: UnaryExpression[131,135] prefix operator="!"
            argument: UpdateExpression[132,135] prefix operator="++"
              argument: Identifier[134,135] name="b"
          consequent: Literal[138,139] value=0 raw="0"
          alternate: Literal[142,143] value=1 raw="1"
  body[9]: ExpressionStatement[146,164]
    expression: CallExpression[146,163]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments[0]: Identifier[158,159] name="x"
      arguments[1]: Identifier[161,162] name="b"
  body[10]: ExpressionStatement[165,177]
    expression: AssignmentExpression[165,176] operator="="
      left: Identifier[165,166] name="x"
      right: UnaryExpression[169,176] prefix operator="!"
        argument: UnaryExpression[171,175] prefix operator="!"
          argument: UpdateExpression[172,175] prefix operator="--"
            argument: Identifier[174,175] name="b"
  body[11]: ExpressionStatement[178,196]
    expression: CallExpression[178,195]
      callee: MemberExpression[178,189]
        object: Identifier[178,185] name="console"
        property: Identifier[186,189] name="log"
      arguments[0]: Identifier[190,191] name="x"
      arguments[1]: Identifier[193,194] name="b"
  body[12]: ExpressionStatement[197,242]
    expression: AssignmentExpression[197,241] operator="="
      left: Identifier[197,198] name="x"
      right: ArrayExpression[201,241]
        elements[0]: BinaryExpression[202,210] operator="<"
          left: Identifier[202,203] name="a"
          right: UnaryExpression[206,210] prefix operator="!"
            argument: UpdateExpression[207,210] prefix operator="--"
              argument: Identifier[209,210] name="b"
        elements[1]: BinaryExpression[212,221] operator="<="
          left: Identifier[212,213] name="a"
          right: UnaryExpression[217,221] prefix operator="!"
            argument: UpdateExpression[218,221] prefix operator="--"
              argument: Identifier[220,221] name="b"
        elements[2]: UnaryExpression[223,228] prefix operator="-"
          argument: UpdateExpression[225,228] prefix operator="--"
            argument: Identifier[227,228] name="b"
        elements[3]: UnaryExpression[230,235] prefix operator="+"
          argument: UpdateExpression[232,235] prefix operator="++"
            argument: Identifier[234,235] name="b"
        elements[4]: UnaryExpression[237,240] prefix operator="!"
          argument: UnaryExpression[238,240] prefix operator="-"
            argument: Identifier[239,240] name="b"
  body[13]: ExpressionStatement[243,265]
    expression: CallExpression[243,264]
      callee: MemberExpression[243,254]
        object: Identifier[243,250] name="console"
        property: Identifier[251,254] name="log"
      arguments: CallExpression[255,263]
        callee: MemberExpression[255,261]
          object: Identifier[255,256] name="x"
          property: Identifier[257,261] name="join"
```

## prints {"mode":"beautify"}: code

```
var a = 0;
var b = 3;
var x;
if (!--b) console.log("zero");
x = !--b;
console.log(x, b);
x = a < !--b;
console.log(x, b);
x = a < (!++b ? 0 : 1);
console.log(x, b);
x = !!--b;
console.log(x, b);
x = [a < !--b, a <= !--b, - --b, + ++b, !-b];
console.log(x.join());
```

## prints {"mode":"minify"}: code

```
var a=0;var b=3;var x;if(!--b)console.log("zero");x=!--b;console.log(x,b);x=a< !--b;console.log(x,b);x=a<(!++b?0:1);console.log(x,b);x=!!--b;console.log(x,b);x=[a< !--b,a<=!--b,- --b,+ ++b,!-b];console.log(x.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var b=3,x;!--b&&console.log("zero"),x=!--b,console.log(x,b),x=0< !--b,console.log(x,b),x=0<(++b?1:0),console.log(x,b),x=!!--b,console.log(x,b),x=[0< !--b,0<=!--b,- --b,+ ++b,!-b],console.log(x.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=0,b=3,x;!--b&&console.log("zero"),x=!--b,console.log(x,b),x=a< !--b,console.log(x,b),x=a<(++b?1:0),console.log(x,b),x=!!--b,console.log(x,b),x=[a< !--b,a<=!--b,- --b,+ ++b,!-b],console.log(x.join());
```

## prints {"mode":"copy"}: code

```
var a = 0;
var b = 3;
var x;
if (!--b) console.log("zero");
x = !--b;
console.log(x, b);
x = a < !--b;
console.log(x, b);
x = a < (!++b ? 0 : 1);
console.log(x, b);
x = !(!--b);
console.log(x, b);
x = [a < !--b, a <= !--b, - --b, + ++b, !-b];
console.log(x.join());

```
