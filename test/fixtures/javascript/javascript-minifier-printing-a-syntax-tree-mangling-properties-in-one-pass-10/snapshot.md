## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]="zDyn" ;[14,15] var[16,19] name[20,21] =[22,23] {[24,25] [[26,27] string[27,33|28,32]="zLit" ][33,34] :[34,35] num[36,37] ,[37,38] [[39,40] name[40,41] ][41,42] :[42,43] num[44,45] ,[45,46] [[47,48] string[48,52|49,51]="zA" +/-[53,54] string[55,59|56,58]="zB" ][59,60] :[60,61] num[62,63] }[64,65] ;[65,66] name[67,68] .[68,69] name[69,74] =[75,76] name[77,78] [[78,79] string[79,85|80,84]="zLit" ][85,86] ;[86,87] function[88,96] name[97,101] ([101,102] name[102,103] )[103,104] {[105,106] return[107,113] name[114,115] [[115,116] name[116,117] ?[118,119] string[120,126|121,125]="zLit" :[127,128] string[129,136|130,135]="zLit2" ][136,137] ;[137,138] }[139,140] name[141,148] .[148,149] name[149,152] ([152,153] name[153,154] .[154,155] name[155,159] ,[159,160] name[161,162] .[162,163] name[163,168] ,[168,169] name[170,171] .[171,172] name[172,176] ,[176,177] name[178,179] [[179,180] string[180,184|181,183]="zA" +/-[185,186] string[187,191|188,190]="zB" ][191,192] ,[192,193] name[194,198] ([198,199] true[199,203] )[203,204] ,[204,205] name[206,210] ([210,211] false[211,216] )[216,217] ,[217,218] name[219,220] ?.[220,222] [[222,223] string[223,229|224,228]="zLit" ][229,230] ,[230,231] name[232,242] .[242,243] name[243,250] )[250,251] ;[251,252] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="k"
      init: Literal[8,14] value="zDyn" raw="\"zDyn\""
  body[1]: VariableDeclaration[16,66] kind="var"
    declarations: VariableDeclarator[20,65]
      id: Identifier[20,21] name="o"
      init: ObjectExpression[24,65]
        properties[0]: Property[26,37] computed kind="init"
          key: Literal[27,33] value="zLit" raw="\"zLit\""
          value: Literal[36,37] value=1 raw="1"
        properties[1]: Property[39,45] computed kind="init"
          key: Identifier[40,41] name="k"
          value: Literal[44,45] value=2 raw="2"
        properties[2]: Property[47,63] computed kind="init"
          key: BinaryExpression[48,59] operator="+"
            left: Literal[48,52] value="zA" raw="\"zA\""
            right: Literal[55,59] value="zB" raw="\"zB\""
          value: Literal[62,63] value=3 raw="3"
  body[2]: ExpressionStatement[67,87]
    expression: AssignmentExpression[67,86] operator="="
      left: MemberExpression[67,74]
        object: Identifier[67,68] name="o"
        property: Identifier[69,74] name="zLit2"
      right: MemberExpression[77,86] computed
        object: Identifier[77,78] name="o"
        property: Literal[79,85] value="zLit" raw="\"zLit\""
  body[3]: FunctionDeclaration[88,140]
    id: Identifier[97,101] name="pick"
    params: Identifier[102,103] name="c"
    body: BlockStatement[105,140]
      body: ReturnStatement[107,138]
        argument: MemberExpression[114,137] computed
          object: Identifier[114,115] name="o"
          property: ConditionalExpression[116,136]
            test: Identifier[116,117] name="c"
            consequent: Literal[120,126] value="zLit" raw="\"zLit\""
            alternate: Literal[129,136] value="zLit2" raw="\"zLit2\""
  body[4]: ExpressionStatement[141,252]
    expression: CallExpression[141,251]
      callee: MemberExpression[141,152]
        object: Identifier[141,148] name="console"
        property: Identifier[149,152] name="log"
      arguments[0]: MemberExpression[153,159]
        object: Identifier[153,154] name="o"
        property: Identifier[155,159] name="zLit"
      arguments[1]: MemberExpression[161,168]
        object: Identifier[161,162] name="o"
        property: Identifier[163,168] name="zLit2"
      arguments[2]: MemberExpression[170,176]
        object: Identifier[170,171] name="o"
        property: Identifier[172,176] name="zAzB"
      arguments[3]: MemberExpression[178,192] computed
        object: Identifier[178,179] name="o"
        property: BinaryExpression[180,191] operator="+"
          left: Literal[180,184] value="zA" raw="\"zA\""
          right: Literal[187,191] value="zB" raw="\"zB\""
      arguments[4]: CallExpression[194,204]
        callee: Identifier[194,198] name="pick"
        arguments: Literal[199,203] value=true raw="true"
      arguments[5]: CallExpression[206,217]
        callee: Identifier[206,210] name="pick"
        arguments: Literal[211,216] value=false raw="false"
      arguments[6]: ChainExpression[219,230]
        expression: MemberExpression[219,230] computed optional
          object: Identifier[219,220] name="o"
          property: Literal[223,229] value="zLit" raw="\"zLit\""
      arguments[7]: MemberExpression[232,250]
        object: Identifier[232,242] name="globalThis"
        property: Identifier[243,250] name="zGlobal"
```

## prints {"mode":"beautify"}: code

```
var k = "zDyn";
var o = { ["zLit"]: 1, [k]: 2, ["zA" + "zB"]: 3 };
o.zLit2 = o["zLit"];
function pick(c) {
  return o[c ? "zLit" : "zLit2"];
}
console.log(
  o.zLit,
  o.zLit2,
  o.zAzB,
  o["zA" + "zB"],
  pick(true),
  pick(false),
  o?.["zLit"],
  globalThis.zGlobal
);
```

## prints {"mode":"minify"}: code

```
var k="zDyn";var o={["zLit"]:1,[k]:2,["zA"+"zB"]:3};o.zLit2=o["zLit"];function pick(c){return o[c?"zLit":"zLit2"]}console.log(o.zLit,o.zLit2,o.zAzB,o["zA"+"zB"],pick(true),pick(false),o?.["zLit"],globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["L"]:3};o.i=o.o;function pick(z){return o[z?"o":"i"]}console.log(o.o,o.i,o.L,o.L,pick(!0),pick(!1),o?.o,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["o"]:3};o.zLit2=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.zLit,o.zLit2,o.o,o.o,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"reserved":["zAlpha","zValue"],"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["L"]:3};o.i=o.o;function pick(z){return o[z?"o":"i"]}console.log(o.o,o.i,o.L,o.L,pick(!0),pick(!1),o?.o,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{"props":{}}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["zAzB"]:3};o.zLit2=o.o;function pick(z){return o[z?"o":"zLit2"]}console.log(o.o,o.zLit2,o.zAzB,o.zAzB,pick(!0),pick(!1),o?.o,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["_$zLit$_"]:1,[k]:2,["_$zAzB$_"]:3};o._$zLit2$_=o._$zLit$_;function pick(z){return o[z?"_$zLit$_":"_$zLit2$_"]}console.log(o._$zLit$_,o._$zLit2$_,o._$zAzB$_,o._$zAzB$_,pick(!0),pick(!1),o?._$zLit$_,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{"props":{}}}}}: code

```
var k="zDyn",o={["_$zLit$S_"]:1,[k]:2,["_$zAzB$S_"]:3};o._$zLit2$S_=o._$zLit$S_;function pick(z){return o[z?"_$zLit$S_":"_$zLit2$S_"]}console.log(o._$zLit$S_,o._$zLit2$S_,o._$zAzB$S_,o._$zAzB$S_,pick(!0),pick(!1),o?._$zLit$S_,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["L"]:3};o.i=o.o;function pick(z){return o[z?"o":"i"]}console.log(o.o,o.i,o.L,o.L,pick(!0),pick(!1),o?.o,globalThis.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_annotated":true,"cache":{"props":{}}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["zAzB"]:3};o.zLit2=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.zLit,o.zLit2,o.zAzB,o.zAzB,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{"props":{}}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["L"]:3};o.o=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.i,o.o,o.L,o.L,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"copy"}: code

```
var k = "zDyn"; var o = { ["zLit"]: 1, [k]: 2, ["zA" + "zB"]: 3 }; o.zLit2 = o["zLit"]; function pick(c) { return o[c ? "zLit" : "zLit2"]; } console.log(o.zLit, o.zLit2, o.zAzB, o["zA" + "zB"], pick(true), pick(false), o?.["zLit"], globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["L"]:3};o.i=o.o;function pick(z){return o[z?"o":"i"]}console.log(o.o,o.i,o.L,o.L,pick(!0),pick(!1),o?.o,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":true,"cache":{}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["o"]:3};o.zLit2=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.zLit,o.zLit2,o.o,o.o,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"keep_quoted":"strict","cache":{}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["L"]:3};o.o=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.i,o.o,o.L,o.L,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":{"regexp":"^_"},"cache":{}}}}: code

```
var k="zDyn",o={["zLit"]:1,[k]:2,["zAzB"]:3};o.zLit2=o.zLit;function pick(z){return o[z?"zLit":"zLit2"]}console.log(o.zLit,o.zLit2,o.zAzB,o.zAzB,pick(!0),pick(!1),o?.zLit,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"regex":"^(zAlpha|zLit|zValue)$","cache":{}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["zAzB"]:3};o.zLit2=o.o;function pick(z){return o[z?"o":"zLit2"]}console.log(o.o,o.zLit2,o.zAzB,o.zAzB,pick(!0),pick(!1),o?.o,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"cache":{}}}}: code

```
var k="zDyn",o={["_$zLit$_"]:1,[k]:2,["_$zAzB$_"]:3};o._$zLit2$_=o._$zLit$_;function pick(z){return o[z?"_$zLit$_":"_$zLit2$_"]}console.log(o._$zLit$_,o._$zLit2$_,o._$zAzB$_,o._$zAzB$_,pick(!0),pick(!1),o?._$zLit$_,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":"S","cache":{}}}}: code

```
var k="zDyn",o={["_$zLit$S_"]:1,[k]:2,["_$zAzB$S_"]:3};o._$zLit2$S_=o._$zLit$S_;function pick(z){return o[z?"_$zLit$S_":"_$zLit2$S_"]}console.log(o._$zLit$S_,o._$zLit2$S_,o._$zAzB$S_,o._$zAzB$S_,pick(!0),pick(!1),o?._$zLit$S_,globalThis.zGlobal);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"undeclared":true,"cache":{}}}}: code

```
var k="zDyn",o={["o"]:1,[k]:2,["L"]:3};o.i=o.o;function pick(z){return o[z?"o":"i"]}console.log(o.o,o.i,o.L,o.L,pick(!0),pick(!1),o?.o,globalThis.u);
```
