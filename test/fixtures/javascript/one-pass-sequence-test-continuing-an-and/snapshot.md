## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,27] ([27,28] name[28,29] )[29,30] {[31,32] if[34,36] ([37,38] name[38,39] )[39,40] return[41,47] ;[47,48] if[50,52] ([53,54] ([54,55] ([55,56] name[56,57] =[58,59] num[60,61] )[61,62] ||[63,65] num[66,67] )[67,68] &&[69,71] num[72,73] )[73,74] var[75,78] name[79,80] ;[80,81] return[83,89] name[90,91] ;[91,92] }[93,94] function[95,103] name[104,110] ([110,111] name[111,112] )[112,113] {[114,115] if[117,119] ([120,121] name[121,122] )[122,123] {[124,125] if[128,130] ([131,132] ([132,133] ([133,134] name[134,135] =[136,137] num[138,139] )[139,140] ||[141,143] string[144,149|145,148]="set" )[149,150] &&[151,153] num[154,155] )[155,156] var[157,160] name[161,162] ;[162,163] }[165,166] return[168,174] name[175,176] ;[176,177] }[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,199] ([199,200] true[200,204] )[204,205] ,[205,206] name[207,208] ,[208,209] name[210,217] ([217,218] false[218,223] )[223,224] ,[224,225] name[226,227] ,[227,228] name[229,235] ([235,236] true[236,240] )[240,241] ,[241,242] name[243,244] )[244,245] ;[245,246] end=247
```

## parses: tree

```
Program[0,247] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,94]
    id: Identifier[20,27] name="guarded"
    params: Identifier[28,29] name="a"
    body: BlockStatement[31,94]
      body[0]: IfStatement[34,48]
        test: Identifier[38,39] name="a"
        consequent: ReturnStatement[41,48]
      body[1]: IfStatement[50,81]
        test: LogicalExpression[54,73] operator="&&"
          left: LogicalExpression[55,67] operator="||"
            left: AssignmentExpression[56,61] operator="="
              left: Identifier[56,57] name="b"
              right: Literal[60,61] value=0 raw="0"
            right: Literal[66,67] value=1 raw="1"
          right: Literal[72,73] value=0 raw="0"
        consequent: VariableDeclaration[75,81] kind="var"
          declarations: VariableDeclarator[79,80]
            id: Identifier[79,80] name="z"
      body[2]: ReturnStatement[83,92]
        argument: Identifier[90,91] name="z"
  body[2]: FunctionDeclaration[95,179]
    id: Identifier[104,110] name="braced"
    params: Identifier[111,112] name="t"
    body: BlockStatement[114,179]
      body[0]: IfStatement[117,166]
        test: Identifier[121,122] name="t"
        consequent: BlockStatement[124,166]
          body: IfStatement[128,163]
            test: LogicalExpression[132,155] operator="&&"
              left: LogicalExpression[133,149] operator="||"
                left: AssignmentExpression[134,139] operator="="
                  left: Identifier[134,135] name="b"
                  right: Literal[138,139] value=2 raw="2"
                right: Literal[144,149] value="set" raw="\"set\""
              right: Literal[154,155] value=0 raw="0"
            consequent: VariableDeclaration[157,163] kind="var"
              declarations: VariableDeclarator[161,162]
                id: Identifier[161,162] name="y"
      body[1]: ReturnStatement[168,177]
        argument: Identifier[175,176] name="y"
  body[3]: ExpressionStatement[180,246]
    expression: CallExpression[180,245]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments[0]: CallExpression[192,205]
        callee: Identifier[192,199] name="guarded"
        arguments: Literal[200,204] value=true raw="true"
      arguments[1]: Identifier[207,208] name="b"
      arguments[2]: CallExpression[210,224]
        callee: Identifier[210,217] name="guarded"
        arguments: Literal[218,223] value=false raw="false"
      arguments[3]: Identifier[226,227] name="b"
      arguments[4]: CallExpression[229,241]
        callee: Identifier[229,235] name="braced"
        arguments: Literal[236,240] value=true raw="true"
      arguments[5]: Identifier[243,244] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = 1;
function guarded(a) {
  if (a) return;
  if (((b = 0) || 1) && 0) var z;
  return z;
}
function braced(t) {
  if (t) {
    if (((b = 2) || "set") && 0) var y;
  }
  return y;
}
console.log(guarded(true), b, guarded(false), b, braced(true), b);
```

## prints {"mode":"minify"}: code

```
var b=1;function guarded(a){if(a)return;if(((b=0)||1)&&0)var z;return z}function braced(t){if(t){if(((b=2)||"set")&&0)var y}return y}console.log(guarded(true),b,guarded(false),b,braced(true),b);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var b=1;function guarded(r){if(!r&&(b=0,1)&&0)var e}function braced(r){if(r&&(b=2)&&0)var e}console.log(guarded(!0),b,guarded(!1),b,braced(!0),b);
```

## prints {"mode":"copy"}: code

```
var b = 1;
function guarded(a) {
	if (a) return;
	if (((b = 0) || 1) && 0) var z;
	return z;
}
function braced(t) {
	if (t) {
		if (((b = 2) || "set") && 0) var y;
	}
	return y;
}
console.log(guarded(true), b, guarded(false), b, braced(true), b);

```
