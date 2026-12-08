## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,23] ([23,24] {[24,25] name[26,29] :[29,30] string[31,36|32,35]="bar" }[37,38] )[38,39] [[39,40] num[40,41] ][41,42] )[42,43] ;[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,63] .[63,64] name[64,68] ([68,69] {[69,70] num[71,72] :[72,73] true[74,78] ,[78,79] num[80,81] :[81,82] true[83,87] }[88,89] )[89,90] [[90,91] num[91,92] ][92,93] )[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] name[108,114] .[114,115] name[115,119] ([119,120] {[120,121] name[122,125] :[125,126] name[127,134] .[134,135] name[135,138] ([138,139] string[139,146|140,145]="value" )[146,147] }[148,149] )[149,150] [[150,151] num[151,152] ][152,153] )[153,154] ;[154,155] name[156,163] .[163,164] name[164,167] ([167,168] ([168,169] name[169,175] .[175,176] name[176,180] ([180,181] {[181,182] name[183,186] :[186,187] true[188,192] }[193,194] )[194,195] [[195,196] num[196,197] ][197,198] =[199,200] string[201,210|202,209]="changed" )[210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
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
```

## prints {"mode":"minify"}: code

```
console.log(Object.keys({foo:"bar"})[0]);console.log(Object.keys({2:true,1:true})[0]);console.log(Object.keys({key:console.log("value")})[0]);console.log(Object.keys({key:true})[0]="changed");
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true,"builtins_ecma":2015},"mangle":false}: code

```
console.log("foo"),console.log("1"),console.log(Object.keys({key:console.log("value")})[0]),console.log(["key"][0]="changed");
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true,"builtins_ecma":2015},"mangle":true}: code

```
console.log("foo"),console.log("1"),console.log(Object.keys({key:console.log("value")})[0]),console.log(["key"][0]="changed");
```
