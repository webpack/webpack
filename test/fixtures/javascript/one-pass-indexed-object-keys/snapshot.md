## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] {[24,25] name[26,29] :[29,30] string[31,36|32,35]="bar" }[37,38] )[38,39] [[39,40] num[40,41] ][41,42] )[42,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,63] .[63,64] name[64,68] ([68,69] {[69,70] num[71,72] :[72,73] true[74,78] ,[78,79] num[80,81] :[81,82] true[83,87] }[88,89] )[89,90] [[90,91] num[91,92] ][92,93] )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,114] .[114,115] name[115,119] ([119,120] {[120,121] name[122,125] :[125,126] name[127,134] .[134,135] name[135,138] ([138,139] string[139,146|140,145]="value" )[146,147] }[148,149] )[149,150] [[150,151] num[151,152] ][152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] ([168,169] name[169,175] .[175,176] name[176,180] ([180,181] {[181,182] name[183,186] :[186,187] true[188,192] }[193,194] )[194,195] [[195,196] num[196,197] ][197,198] =[199,200] string[201,210|202,209]="changed" )[210,211] )[211,212] ;[212,213] name[214,221] .[221,222] name[222,225] ([225,226] name[226,232] .[232,233] name[233,237] ([237,238] {[238,239] name[240,243] :[243,244] string[245,250|246,249]="bar" }[251,252] )[252,253] [[253,254] num[254,255] ][255,256] )[256,257] ;[257,258] name[259,266] .[266,267] name[267,270] ([270,271] name[271,277] .[277,278] name[278,282] ([282,283] {[283,284] }[284,285] )[285,286] [[286,287] num[287,288] ][288,289] )[289,290] ;[290,291] name[292,297] .[297,298] name[298,307] [[307,308] num[308,309] ][309,310] =[311,312] string[313,322|314,321]="patched" ;[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,342] .[342,343] name[343,347] ([347,348] {[348,349] name[350,353] :[353,354] string[355,360|356,359]="bar" }[361,362] )[362,363] [[363,364] num[364,365] ][365,366] )[366,367] ;[367,368] end=369
```

## parses: tree

```
Program[0,369] sourceType="module"
  body[0]: ExpressionStatement[0,44]
    expression: CallExpression[0,43]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[12,42] computed
        object: CallExpression[12,39]
          callee: MemberExpression[12,23]
            object: Identifier[12,18] name="Object"
            property: Identifier[19,23] name="keys"
          arguments: ObjectExpression[24,38]
            properties: Property[26,36] kind="init"
              key: Identifier[26,29] name="foo"
              value: Literal[31,36] value="bar" raw="\"bar\""
        property: Literal[40,41] value=0 raw="0"
  body[1]: ExpressionStatement[45,95]
    expression: CallExpression[45,94]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments: MemberExpression[57,93] computed
        object: CallExpression[57,90]
          callee: MemberExpression[57,68]
            object: Identifier[57,63] name="Object"
            property: Identifier[64,68] name="keys"
          arguments: ObjectExpression[69,89]
            properties[0]: Property[71,78] kind="init"
              key: Literal[71,72] value=2 raw="2"
              value: Literal[74,78] value=true raw="true"
            properties[1]: Property[80,87] kind="init"
              key: Literal[80,81] value=1 raw="1"
              value: Literal[83,87] value=true raw="true"
        property: Literal[91,92] value=0 raw="0"
  body[2]: ExpressionStatement[96,155]
    expression: CallExpression[96,154]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: MemberExpression[108,153] computed
        object: CallExpression[108,150]
          callee: MemberExpression[108,119]
            object: Identifier[108,114] name="Object"
            property: Identifier[115,119] name="keys"
          arguments: ObjectExpression[120,149]
            properties: Property[122,147] kind="init"
              key: Identifier[122,125] name="key"
              value: CallExpression[127,147]
                callee: MemberExpression[127,138]
                  object: Identifier[127,134] name="console"
                  property: Identifier[135,138] name="log"
                arguments: Literal[139,146] value="value" raw="\"value\""
        property: Literal[151,152] value=0 raw="0"
  body[3]: ExpressionStatement[156,213]
    expression: CallExpression[156,212]
      callee: MemberExpression[156,167]
        object: Identifier[156,163] name="console"
        property: Identifier[164,167] name="log"
      arguments: AssignmentExpression[169,210] operator="="
        left: MemberExpression[169,198] computed
          object: CallExpression[169,195]
            callee: MemberExpression[169,180]
              object: Identifier[169,175] name="Object"
              property: Identifier[176,180] name="keys"
            arguments: ObjectExpression[181,194]
              properties: Property[183,192] kind="init"
                key: Identifier[183,186] name="key"
                value: Literal[188,192] value=true raw="true"
          property: Literal[196,197] value=0 raw="0"
        right: Literal[201,210] value="changed" raw="\"changed\""
  body[4]: ExpressionStatement[214,258]
    expression: CallExpression[214,257]
      callee: MemberExpression[214,225]
        object: Identifier[214,221] name="console"
        property: Identifier[222,225] name="log"
      arguments: MemberExpression[226,256] computed
        object: CallExpression[226,253]
          callee: MemberExpression[226,237]
            object: Identifier[226,232] name="Object"
            property: Identifier[233,237] name="keys"
          arguments: ObjectExpression[238,252]
            properties: Property[240,250] kind="init"
              key: Identifier[240,243] name="foo"
              value: Literal[245,250] value="bar" raw="\"bar\""
        property: Literal[254,255] value=2 raw="2"
  body[5]: ExpressionStatement[259,291]
    expression: CallExpression[259,290]
      callee: MemberExpression[259,270]
        object: Identifier[259,266] name="console"
        property: Identifier[267,270] name="log"
      arguments: MemberExpression[271,289] computed
        object: CallExpression[271,286]
          callee: MemberExpression[271,282]
            object: Identifier[271,277] name="Object"
            property: Identifier[278,282] name="keys"
          arguments: ObjectExpression[283,285]
        property: Literal[287,288] value=0 raw="0"
  body[6]: ExpressionStatement[292,323]
    expression: AssignmentExpression[292,322] operator="="
      left: MemberExpression[292,310] computed
        object: MemberExpression[292,307]
          object: Identifier[292,297] name="Array"
          property: Identifier[298,307] name="prototype"
        property: Literal[308,309] value=1 raw="1"
      right: Literal[313,322] value="patched" raw="\"patched\""
  body[7]: ExpressionStatement[324,368]
    expression: CallExpression[324,367]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: MemberExpression[336,366] computed
        object: CallExpression[336,363]
          callee: MemberExpression[336,347]
            object: Identifier[336,342] name="Object"
            property: Identifier[343,347] name="keys"
          arguments: ObjectExpression[348,362]
            properties: Property[350,360] kind="init"
              key: Identifier[350,353] name="foo"
              value: Literal[355,360] value="bar" raw="\"bar\""
        property: Literal[364,365] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(Object.keys({ foo: "bar" })[0]);
console.log(Object.keys({ 2: true, 1: true })[0]);
console.log(Object.keys({ key: console.log("value") })[0]);
console.log(Object.keys({ key: true })[0] = "changed");
console.log(Object.keys({ foo: "bar" })[2]);
console.log(Object.keys({})[0]);
Array.prototype[1] = "patched";
console.log(Object.keys({ foo: "bar" })[1]);
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({foo:"bar"})[0]);console.log(Object.keys({2:true,1:true})[0]);console.log(Object.keys({key:console.log("value")})[0]);console.log(Object.keys({key:true})[0]="changed");console.log(Object.keys({foo:"bar"})[2]);console.log(Object.keys({})[0]);Array.prototype[1]="patched";console.log(Object.keys({foo:"bar"})[1]);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true,"builtins_ecma":2015},"mangle":false}: code

```
console.log("foo");console.log("1");console.log(Object.keys({key:console.log("value")})[0]);console.log(["key"][0]="changed");console.log(void 0);console.log([][0]);Array.prototype[1]="patched";console.log(["foo"][1]);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true,"builtins_ecma":2015},"mangle":true}: code

```
console.log("foo");console.log("1");console.log(Object.keys({key:console.log("value")})[0]);console.log(["key"][0]="changed");console.log(void 0);console.log([][0]);Array.prototype[1]="patched";console.log(["foo"][1]);
```

## prints {"mode":"copy"}: code

```
console.log(Object.keys({ foo: "bar" })[0]);
console.log(Object.keys({ 2: true, 1: true })[0]);
console.log(Object.keys({ key: console.log("value") })[0]);
console.log((Object.keys({ key: true })[0] = "changed"));
console.log(Object.keys({ foo: "bar" })[2]);
console.log(Object.keys({})[0]);
Array.prototype[1] = "patched";
console.log(Object.keys({ foo: "bar" })[1]);

```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("foo"),console.log("1"),console.log(Object.keys({key:console.log("value")})[0]),console.log(["key"][0]="changed"),console.log(void 0),console.log([][0]),Array.prototype[1]="patched",console.log(["foo"][1]);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
console.log(Object.keys({foo:"bar"})[0]),console.log(Object.keys({2:!0,1:!0})[0]),console.log(Object.keys({key:console.log("value")})[0]),console.log(Object.keys({key:!0})[0]="changed"),console.log(Object.keys({foo:"bar"})[2]),console.log(Object.keys({})[0]),Array.prototype[1]="patched",console.log(Object.keys({foo:"bar"})[1]);
```
