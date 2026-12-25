## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] ([16,17] name[17,24] .[24,25] name[25,28] ([28,29] string[29,32|30,31]="x" )[32,33] ,[33,34] num[35,36] )[36,37] ;[37,38] const[39,44] name[45,46] =[47,48] ([49,50] )[50,51] =>[52,54] ([55,56] name[56,63] .[63,64] name[64,67] ([67,68] string[68,71|69,70]="y" )[71,72] ,[72,73] num[74,75] )[75,76] ;[76,77] name[78,85] .[85,86] name[86,89] ([89,90] name[90,91] ([91,92] )[92,93] ||[94,96] true[97,101] ||[102,104] name[105,106] ([106,107] )[107,108] )[108,109] ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] ([123,124] name[124,125] ([125,126] )[126,127] ||[128,130] true[131,135] )[135,136] &&[137,139] name[140,141] ([141,142] )[142,143] )[143,144] ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] ([158,159] name[159,160] ([160,161] )[161,162] ||[163,165] true[166,170] )[170,171] &&[172,174] name[175,176] ([176,177] )[177,178] )[178,179] ;[179,180] name[181,188] .[188,189] name[189,192] ([192,193] ([193,194] name[194,195] ([195,196] )[196,197] ||[198,200] false[201,206] )[206,207] &&[208,210] name[211,212] ([212,213] )[213,214] )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] ([229,230] name[230,231] ([231,232] )[232,233] ||[234,236] false[237,242] )[242,243] &&[244,246] name[247,248] ([248,249] )[249,250] )[250,251] ;[251,252] if[253,255] ([256,257] name[257,258] ([258,259] )[259,260] ||[261,263] true[264,268] )[268,269] name[270,271] ([271,272] )[272,273] ;[273,274] if[275,277] ([278,279] name[279,280] ([280,281] )[281,282] &&[283,285] true[286,290] )[290,291] name[292,293] ([293,294] )[294,295] ;[295,296] end=297
```

## parses: tree

```
Program[0,297] sourceType="module"
  body[0]: VariableDeclaration[0,38] kind="const"
    declarations: VariableDeclarator[6,37]
      id: Identifier[6,7] name="x"
      init: ArrowFunctionExpression[10,37] expression
        body: SequenceExpression[17,36]
          expressions[0]: CallExpression[17,33]
            callee: MemberExpression[17,28]
              object: Identifier[17,24] name="console"
              property: Identifier[25,28] name="log"
            arguments: Literal[29,32] value="x" raw="\"x\""
          expressions[1]: Literal[35,36] value=1 raw="1"
  body[1]: VariableDeclaration[39,77] kind="const"
    declarations: VariableDeclarator[45,76]
      id: Identifier[45,46] name="y"
      init: ArrowFunctionExpression[49,76] expression
        body: SequenceExpression[56,75]
          expressions[0]: CallExpression[56,72]
            callee: MemberExpression[56,67]
              object: Identifier[56,63] name="console"
              property: Identifier[64,67] name="log"
            arguments: Literal[68,71] value="y" raw="\"y\""
          expressions[1]: Literal[74,75] value=0 raw="0"
  body[2]: ExpressionStatement[78,110]
    expression: CallExpression[78,109]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments: LogicalExpression[90,108] operator="||"
        left: LogicalExpression[90,101] operator="||"
          left: CallExpression[90,93]
            callee: Identifier[90,91] name="x"
          right: Literal[97,101] value=true raw="true"
        right: CallExpression[105,108]
          callee: Identifier[105,106] name="y"
  body[3]: ExpressionStatement[111,145]
    expression: CallExpression[111,144]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments: LogicalExpression[123,143] operator="&&"
        left: LogicalExpression[124,135] operator="||"
          left: CallExpression[124,127]
            callee: Identifier[124,125] name="x"
          right: Literal[131,135] value=true raw="true"
        right: CallExpression[140,143]
          callee: Identifier[140,141] name="y"
  body[4]: ExpressionStatement[146,180]
    expression: CallExpression[146,179]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments: LogicalExpression[158,178] operator="&&"
        left: LogicalExpression[159,170] operator="||"
          left: CallExpression[159,162]
            callee: Identifier[159,160] name="y"
          right: Literal[166,170] value=true raw="true"
        right: CallExpression[175,178]
          callee: Identifier[175,176] name="x"
  body[5]: ExpressionStatement[181,216]
    expression: CallExpression[181,215]
      callee: MemberExpression[181,192]
        object: Identifier[181,188] name="console"
        property: Identifier[189,192] name="log"
      arguments: LogicalExpression[193,214] operator="&&"
        left: LogicalExpression[194,206] operator="||"
          left: CallExpression[194,197]
            callee: Identifier[194,195] name="x"
          right: Literal[201,206] value=false raw="false"
        right: CallExpression[211,214]
          callee: Identifier[211,212] name="y"
  body[6]: ExpressionStatement[217,252]
    expression: CallExpression[217,251]
      callee: MemberExpression[217,228]
        object: Identifier[217,224] name="console"
        property: Identifier[225,228] name="log"
      arguments: LogicalExpression[229,250] operator="&&"
        left: LogicalExpression[230,242] operator="||"
          left: CallExpression[230,233]
            callee: Identifier[230,231] name="y"
          right: Literal[237,242] value=false raw="false"
        right: CallExpression[247,250]
          callee: Identifier[247,248] name="x"
  body[7]: IfStatement[253,274]
    test: LogicalExpression[257,268] operator="||"
      left: CallExpression[257,260]
        callee: Identifier[257,258] name="x"
      right: Literal[264,268] value=true raw="true"
    consequent: ExpressionStatement[270,274]
      expression: CallExpression[270,273]
        callee: Identifier[270,271] name="y"
  body[8]: IfStatement[275,296]
    test: LogicalExpression[279,290] operator="&&"
      left: CallExpression[279,282]
        callee: Identifier[279,280] name="x"
      right: Literal[286,290] value=true raw="true"
    consequent: ExpressionStatement[292,296]
      expression: CallExpression[292,295]
        callee: Identifier[292,293] name="y"
```

## prints {"mode":"beautify"}: code

```
const x = () => (console.log("x"), 1);
const y = () => (console.log("y"), 0);
console.log(x() || true || y());
console.log((x() || true) && y());
console.log((y() || true) && x());
console.log((x() || false) && y());
console.log((y() || false) && x());
if (x() || true) y();
if (x() && true) y();
```

## prints {"mode":"minify"}: code

```
const x=()=>(console.log("x"),1);const y=()=>(console.log("y"),0);console.log(x()||true||y());console.log((x()||true)&&y());console.log((y()||true)&&x());console.log((x()||false)&&y());console.log((y()||false)&&x());if(x()||true)y();if(x()&&true)y();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const x=()=>(console.log("x"),1),y=()=>(console.log("y"),0);console.log(x()||!0);console.log((x(),y()));console.log((y(),x()));console.log(!!x()&&y());console.log(!!y()&&x());x(),y();x()&&y();
```

## prints {"mode":"copy"}: code

```
const x = () => (console.log("x"), 1);
const y = () => (console.log("y"), 0);
console.log(x() || true || y());
console.log((x() || true) && y());
console.log((y() || true) && x());
console.log((x() || false) && y());
console.log((y() || false) && x());
if (x() || true) y();
if (x() && true) y();

```
