## tokenizes: tokens

```
const[0,5] name[6,8] =[9,10] name[11,12] =>[13,15] name[16,17] ;[17,18] const[19,24] name[25,28] =[29,30] name[31,32] =>[33,35] name[36,37] +/-[38,39] num[40,41] ;[41,42] name[43,50] .[50,51] name[51,54] ([54,55] name[55,57] ([57,58] name[58,61] ([61,62] num[62,63] )[63,64] )[64,65] ,[65,66] name[67,69] ([69,70] name[70,73] )[73,74] ([74,75] num[75,76] )[76,77] )[77,78] ;[78,79] name[80,83] name[84,87] =[88,89] name[90,91] =>[92,94] name[95,96] +/-[97,98] num[99,100] ;[100,101] const[102,107] name[108,114] =[115,116] name[117,119] ([119,120] name[120,123] )[123,124] ([124,125] num[125,126] )[126,127] ;[127,128] name[129,132] =[133,134] name[135,136] =>[137,139] name[140,141] +/-[142,143] num[144,145] ;[145,146] name[147,154] .[154,155] name[155,158] ([158,159] name[159,165] ,[165,166] name[167,169] ([169,170] name[170,173] )[173,174] ([174,175] num[175,176] )[176,177] )[177,178] ;[178,179] const[180,185] name[186,189] =[190,191] [[192,193] ][193,194] ;[194,195] const[196,201] name[202,206] =[207,208] name[209,210] =>[211,213] ([214,215] name[215,218] .[218,219] name[219,223] ([223,224] name[224,225] )[225,226] ,[226,227] name[228,229] )[229,230] ;[230,231] name[232,239] .[239,240] name[240,243] ([243,244] name[244,246] ([246,247] name[247,250] )[250,251] ([251,252] name[252,256] ([256,257] num[257,258] )[258,259] )[259,260] ,[260,261] name[262,265] .[265,266] name[266,272] )[272,273] ;[273,274] end=275
```

## parses: tree

```
Program[0,275] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,8] name="id"
      init: ArrowFunctionExpression[11,17] expression
        params: Identifier[11,12] name="x"
        body: Identifier[16,17] name="x"
  body[1]: VariableDeclaration[19,42] kind="const"
    declarations: VariableDeclarator[25,41]
      id: Identifier[25,28] name="inc"
      init: ArrowFunctionExpression[31,41] expression
        params: Identifier[31,32] name="x"
        body: BinaryExpression[36,41] operator="+"
          left: Identifier[36,37] name="x"
          right: Literal[40,41] value=1 raw="1"
  body[2]: ExpressionStatement[43,79]
    expression: CallExpression[43,78]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments[0]: CallExpression[55,65]
        callee: Identifier[55,57] name="id"
        arguments: CallExpression[58,64]
          callee: Identifier[58,61] name="inc"
          arguments: Literal[62,63] value=1 raw="1"
      arguments[1]: CallExpression[67,77]
        callee: CallExpression[67,74]
          callee: Identifier[67,69] name="id"
          arguments: Identifier[70,73] name="inc"
        arguments: Literal[75,76] value=2 raw="2"
  body[3]: VariableDeclaration[80,101] kind="let"
    declarations: VariableDeclarator[84,100]
      id: Identifier[84,87] name="dec"
      init: ArrowFunctionExpression[90,100] expression
        params: Identifier[90,91] name="x"
        body: BinaryExpression[95,100] operator="-"
          left: Identifier[95,96] name="x"
          right: Literal[99,100] value=1 raw="1"
  body[4]: VariableDeclaration[102,128] kind="const"
    declarations: VariableDeclarator[108,127]
      id: Identifier[108,114] name="before"
      init: CallExpression[117,127]
        callee: CallExpression[117,124]
          callee: Identifier[117,119] name="id"
          arguments: Identifier[120,123] name="dec"
        arguments: Literal[125,126] value=5 raw="5"
  body[5]: ExpressionStatement[129,146]
    expression: AssignmentExpression[129,145] operator="="
      left: Identifier[129,132] name="dec"
      right: ArrowFunctionExpression[135,145] expression
        params: Identifier[135,136] name="x"
        body: BinaryExpression[140,145] operator="-"
          left: Identifier[140,141] name="x"
          right: Literal[144,145] value=2 raw="2"
  body[6]: ExpressionStatement[147,179]
    expression: CallExpression[147,178]
      callee: MemberExpression[147,158]
        object: Identifier[147,154] name="console"
        property: Identifier[155,158] name="log"
      arguments[0]: Identifier[159,165] name="before"
      arguments[1]: CallExpression[167,177]
        callee: CallExpression[167,174]
          callee: Identifier[167,169] name="id"
          arguments: Identifier[170,173] name="dec"
        arguments: Literal[175,176] value=5 raw="5"
  body[7]: VariableDeclaration[180,195] kind="const"
    declarations: VariableDeclarator[186,194]
      id: Identifier[186,189] name="log"
      init: ArrayExpression[192,194]
  body[8]: VariableDeclaration[196,231] kind="const"
    declarations: VariableDeclarator[202,230]
      id: Identifier[202,206] name="push"
      init: ArrowFunctionExpression[209,230] expression
        params: Identifier[209,210] name="x"
        body: SequenceExpression[215,229]
          expressions[0]: CallExpression[215,226]
            callee: MemberExpression[215,223]
              object: Identifier[215,218] name="log"
              property: Identifier[219,223] name="push"
            arguments: Identifier[224,225] name="x"
          expressions[1]: Identifier[228,229] name="x"
  body[9]: ExpressionStatement[232,274]
    expression: CallExpression[232,273]
      callee: MemberExpression[232,243]
        object: Identifier[232,239] name="console"
        property: Identifier[240,243] name="log"
      arguments[0]: CallExpression[244,260]
        callee: CallExpression[244,251]
          callee: Identifier[244,246] name="id"
          arguments: Identifier[247,250] name="inc"
        arguments: CallExpression[252,259]
          callee: Identifier[252,256] name="push"
          arguments: Literal[257,258] value=3 raw="3"
      arguments[1]: MemberExpression[262,272]
        object: Identifier[262,265] name="log"
        property: Identifier[266,272] name="length"
```

## prints {"mode":"beautify"}: code

```
const id = (x) => x;
const inc = (x) => x + 1;
console.log(id(inc(1)), id(inc)(2));
let dec = (x) => x - 1;
const before = id(dec)(5);
dec = (x) => x - 2;
console.log(before, id(dec)(5));
const log = [];
const push = (x) => (log.push(x), x);
console.log(id(inc)(push(3)), log.length);
```

## prints {"mode":"minify"}: code

```
const id=x=>x;const inc=x=>x+1;console.log(id(inc(1)),id(inc)(2));let dec=x=>x-1;const before=id(dec)(5);dec=x=>x-2;console.log(before,id(dec)(5));const log=[];const push=x=>(log.push(x),x);console.log(id(inc)(push(3)),log.length);
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":false}: code

```
let inc=x=>x+1;console.log(2,3);let dec=x=>x-1,before=dec(5);dec=x=>x-2;console.log(before,dec(5));let log=[];console.log(inc((log.push(3),3)),log.length);
```

## prints {"mode":"minify","compress":{"defaults":false,"inline":true,"reduce_vars":true,"unused":true,"toplevel":true},"mangle":true}: code

```
let inc=o=>o+1;console.log(2,3);let dec=o=>o-1,before=dec(5);dec=o=>o-2;console.log(before,dec(5));let log=[];console.log(inc((log.push(3),3)),log.length);
```

## prints {"mode":"copy"}: code

```
const id = x => x;
const inc = x => x + 1;
console.log(id(inc(1)), id(inc)(2));
let dec = x => x - 1;
const before = id(dec)(5);
dec = x => x - 2;
console.log(before, id(dec)(5));
const log = [];
const push = x => (log.push(x), x);
console.log(id(inc)(push(3)), log.length);

```
