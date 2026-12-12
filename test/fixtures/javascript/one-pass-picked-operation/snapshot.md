## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] name[11,15] .[15,16] name[16,22] ([22,23] )[23,24] </>/<=/>=[25,26] num[27,28] ;[28,29] var[30,33] name[34,39] =[40,41] num[42,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] {[57,58] name[59,62] :[62,63] string[64,70|65,69]="FAIL" ,[70,71] name[72,75] :[75,76] name[77,81] ?[82,83] string[84,90|85,89]="PASS" :[91,92] string[93,99|94,98]="FAIL" }[100,101] .[101,102] name[102,105] )[105,106] ;[106,107] name[108,115] .[115,116] name[116,119] ([119,120] [[120,121] {[121,122] name[123,126] :[126,127] name[128,132] ||[133,135] string[136,140|137,139]="no" }[141,142] .[142,143] name[143,146] ][146,147] ,[147,148] {[149,150] name[151,154] :[154,155] ([156,157] name[157,162] _=[163,165] num[166,167] )[167,168] }[169,170] .[170,171] name[171,174] )[174,175] ;[175,176] name[177,184] .[184,185] name[185,188] ([188,189] {[189,190] name[191,194] :[194,195] name[196,200] ?[201,202] num[203,204] :[205,206] num[207,208] }[209,210] .[210,211] name[211,214] +/-[215,216] num[217,218] ,[218,219] {[220,221] name[222,225] :[225,226] name[227,232] ++/--[232,234] }[235,236] .[236,237] name[237,240] ,[240,241] name[242,247] )[247,248] ;[248,249] function[250,258] name[259,263] ([263,264] )[264,265] {[266,267] return[269,275] {[276,277] name[278,281] :[281,282] name[283,287] &&[288,290] string[291,296|292,295]="yes" }[297,298] .[298,299] name[299,302] ;[302,303] }[304,305] name[306,313] .[313,314] name[314,317] ([317,318] name[318,322] ([322,323] )[323,324] ,[324,325] name[326,330] ([330,331] )[331,332] )[332,333] ;[333,334] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,8] name="flag"
      init: BinaryExpression[11,28] operator="<"
        left: CallExpression[11,24]
          callee: MemberExpression[11,22]
            object: Identifier[11,15] name="Math"
            property: Identifier[16,22] name="random"
        right: Literal[27,28] value=2 raw="2"
  body[1]: VariableDeclaration[30,44] kind="var"
    declarations: VariableDeclarator[34,43]
      id: Identifier[34,39] name="count"
      init: Literal[42,43] value=0 raw="0"
  body[2]: ExpressionStatement[45,107]
    expression: CallExpression[45,106]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: MemberExpression[57,105]
        object: ObjectExpression[57,101]
          properties[0]: Property[59,70] kind="init"
            key: Identifier[59,62] name="key"
            value: Literal[64,70] value="FAIL" raw="\"FAIL\""
          properties[1]: Property[72,99] kind="init"
            key: Identifier[72,75] name="key"
            value: ConditionalExpression[77,99]
              test: Identifier[77,81] name="flag"
              consequent: Literal[84,90] value="PASS" raw="\"PASS\""
              alternate: Literal[93,99] value="FAIL" raw="\"FAIL\""
        property: Identifier[102,105] name="key"
  body[3]: ExpressionStatement[108,176]
    expression: CallExpression[108,175]
      callee: MemberExpression[108,119]
        object: Identifier[108,115] name="console"
        property: Identifier[116,119] name="log"
      arguments[0]: ArrayExpression[120,147]
        elements: MemberExpression[121,146]
          object: ObjectExpression[121,142]
            properties: Property[123,140] kind="init"
              key: Identifier[123,126] name="key"
              value: LogicalExpression[128,140] operator="||"
                left: Identifier[128,132] name="flag"
                right: Literal[136,140] value="no" raw="\"no\""
          property: Identifier[143,146] name="key"
      arguments[1]: MemberExpression[149,174]
        object: ObjectExpression[149,170]
          properties: Property[151,168] kind="init"
            key: Identifier[151,154] name="key"
            value: AssignmentExpression[157,167] operator="+="
              left: Identifier[157,162] name="count"
              right: Literal[166,167] value=2 raw="2"
        property: Identifier[171,174] name="key"
  body[4]: ExpressionStatement[177,249]
    expression: CallExpression[177,248]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments[0]: BinaryExpression[189,218] operator="+"
        left: MemberExpression[189,214]
          object: ObjectExpression[189,210]
            properties: Property[191,208] kind="init"
              key: Identifier[191,194] name="key"
              value: ConditionalExpression[196,208]
                test: Identifier[196,200] name="flag"
                consequent: Literal[203,204] value=1 raw="1"
                alternate: Literal[207,208] value=2 raw="2"
          property: Identifier[211,214] name="key"
        right: Literal[217,218] value=1 raw="1"
      arguments[1]: MemberExpression[220,240]
        object: ObjectExpression[220,236]
          properties: Property[222,234] kind="init"
            key: Identifier[222,225] name="key"
            value: UpdateExpression[227,234] operator="++"
              argument: Identifier[227,232] name="count"
        property: Identifier[237,240] name="key"
      arguments[2]: Identifier[242,247] name="count"
  body[5]: FunctionDeclaration[250,305]
    id: Identifier[259,263] name="read"
    body: BlockStatement[266,305]
      body: ReturnStatement[269,303]
        argument: MemberExpression[276,302]
          object: ObjectExpression[276,298]
            properties: Property[278,296] kind="init"
              key: Identifier[278,281] name="key"
              value: LogicalExpression[283,296] operator="&&"
                left: Identifier[283,287] name="flag"
                right: Literal[291,296] value="yes" raw="\"yes\""
          property: Identifier[299,302] name="key"
  body[6]: ExpressionStatement[306,334]
    expression: CallExpression[306,333]
      callee: MemberExpression[306,317]
        object: Identifier[306,313] name="console"
        property: Identifier[314,317] name="log"
      arguments[0]: CallExpression[318,324]
        callee: Identifier[318,322] name="read"
      arguments[1]: CallExpression[326,332]
        callee: Identifier[326,330] name="read"
```

## prints {"mode":"beautify"}: code

```
var flag = Math.random() < 2;
var count = 0;
console.log({ key: "FAIL", key: flag ? "PASS" : "FAIL" }.key);
console.log([{ key: flag || "no" }.key], { key: count += 2 }.key);
console.log({ key: flag ? 1 : 2 }.key + 1, { key: count++ }.key, count);
function read() {
  return { key: flag && "yes" }.key;
}
console.log(read(), read());
```

## prints {"mode":"minify"}: code

```
var flag=Math.random()<2;var count=0;console.log({key:"FAIL",key:flag?"PASS":"FAIL"}.key);console.log([{key:flag||"no"}.key],{key:count+=2}.key);console.log({key:flag?1:2}.key+1,{key:count++}.key,count);function read(){return{key:flag&&"yes"}.key}console.log(read(),read());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var flag=Math.random()<2,count=0;console.log(flag?"PASS":"FAIL"),console.log([flag||"no"],count+=2),console.log({key:flag?1:2}.key+1,count++,count);function read(){return flag&&"yes"}console.log(read(),read());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var flag=Math.random()<2,count=0;console.log(flag?"PASS":"FAIL"),console.log([flag||"no"],count+=2),console.log({key:flag?1:2}.key+1,count++,count);function read(){return flag&&"yes"}console.log(read(),read());
```

## prints {"mode":"copy"}: code

```
var flag = Math.random() < 2;
var count = 0;
console.log({ key: "FAIL", key: flag ? "PASS" : "FAIL" }.key);
console.log([{ key: flag || "no" }.key], { key: (count += 2) }.key);
console.log({ key: flag ? 1 : 2 }.key + 1, { key: count++ }.key, count);
function read() {
	return { key: flag && "yes" }.key;
}
console.log(read(), read());

```
