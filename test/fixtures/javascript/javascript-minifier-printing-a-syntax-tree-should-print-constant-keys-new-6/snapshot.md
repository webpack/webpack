## tokenizes: tokens

```
export[0,6] function[7,15] name[16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] {[22,23] return[23,29] [[30,31] name[31,37] .[37,38] name[38,42] ([42,43] [[43,44] num[44,46] ,[46,47] ,[47,48] num[48,50] ][50,51] )[51,52] ,[52,53] name[53,59] .[59,60] name[60,66] ([66,67] [[67,68] num[68,70] ,[70,71] ,[71,72] num[72,74] ][74,75] )[75,76] ,[76,77] name[77,83] .[83,84] name[84,91] ([91,92] [[92,93] num[93,95] ,[95,96] ,[96,97] num[97,99] ][99,100] )[100,101] ,[101,102] name[102,108] .[108,109] name[109,113] ([113,114] string[114,118|115,117]="ab" )[118,119] ,[119,120] name[120,126] .[126,127] name[127,134] ([134,135] string[135,138|136,137]="a" )[138,139] ,[139,140] name[140,146] .[146,147] name[147,151] ([151,152] [[152,153] name[153,154] ([154,155] )[155,156] ][156,157] )[157,158] ,[158,159] name[159,165] .[165,166] name[166,170] ([170,171] [[171,172] ...[172,175] name[175,176] ][176,177] )[177,178] ,[178,179] name[179,185] .[185,186] name[186,190] ?.[190,192] ([192,193] [[193,194] num[194,195] ][195,196] )[196,197] ][197,198] }[198,199] export[200,206] function[207,215] name[216,217] ([217,218] name[218,224] )[224,225] {[225,226] return[226,232] name[233,239] .[239,240] name[240,244] ([244,245] [[245,246] num[246,247] ][247,248] )[248,249] }[249,250] end=250
```

## parses: tree

```
Program[0,250] sourceType="module"
  body[0]: ExportNamedDeclaration[0,199]
    declaration: FunctionDeclaration[7,199]
      id: Identifier[16,17] name="e"
      params[0]: Identifier[18,19] name="g"
      params[1]: Identifier[20,21] name="l"
      body: BlockStatement[22,199]
        body: ReturnStatement[23,198]
          argument: ArrayExpression[30,198]
            elements[0]: CallExpression[31,52]
              callee: MemberExpression[31,42]
                object: Identifier[31,37] name="Object"
                property: Identifier[38,42] name="keys"
              arguments: ArrayExpression[43,51]
                elements[0]: Literal[44,46] value=10 raw="10"
                elements[1]: null
                elements[2]: Literal[48,50] value=30 raw="30"
            elements[1]: CallExpression[53,76]
              callee: MemberExpression[53,66]
                object: Identifier[53,59] name="Object"
                property: Identifier[60,66] name="values"
              arguments: ArrayExpression[67,75]
                elements[0]: Literal[68,70] value=10 raw="10"
                elements[1]: null
                elements[2]: Literal[72,74] value=30 raw="30"
            elements[2]: CallExpression[77,101]
              callee: MemberExpression[77,91]
                object: Identifier[77,83] name="Object"
                property: Identifier[84,91] name="entries"
              arguments: ArrayExpression[92,100]
                elements[0]: Literal[93,95] value=10 raw="10"
                elements[1]: null
                elements[2]: Literal[97,99] value=30 raw="30"
            elements[3]: CallExpression[102,119]
              callee: MemberExpression[102,113]
                object: Identifier[102,108] name="Object"
                property: Identifier[109,113] name="keys"
              arguments: Literal[114,118] value="ab" raw="\"ab\""
            elements[4]: CallExpression[120,139]
              callee: MemberExpression[120,134]
                object: Identifier[120,126] name="Object"
                property: Identifier[127,134] name="entries"
              arguments: Literal[135,138] value="a" raw="\"a\""
            elements[5]: CallExpression[140,158]
              callee: MemberExpression[140,151]
                object: Identifier[140,146] name="Object"
                property: Identifier[147,151] name="keys"
              arguments: ArrayExpression[152,157]
                elements: CallExpression[153,156]
                  callee: Identifier[153,154] name="g"
            elements[6]: CallExpression[159,178]
              callee: MemberExpression[159,170]
                object: Identifier[159,165] name="Object"
                property: Identifier[166,170] name="keys"
              arguments: ArrayExpression[171,177]
                elements: SpreadElement[172,176]
                  argument: Identifier[175,176] name="l"
            elements[7]: ChainExpression[179,197]
              expression: CallExpression[179,197] optional
                callee: MemberExpression[179,190]
                  object: Identifier[179,185] name="Object"
                  property: Identifier[186,190] name="keys"
                arguments: ArrayExpression[193,196]
                  elements: Literal[194,195] value=1 raw="1"
  body[1]: ExportNamedDeclaration[200,250]
    declaration: FunctionDeclaration[207,250]
      id: Identifier[216,217] name="s"
      params: Identifier[218,224] name="Object"
      body: BlockStatement[225,250]
        body: ReturnStatement[226,249]
          argument: CallExpression[233,249]
            callee: MemberExpression[233,244]
              object: Identifier[233,239] name="Object"
              property: Identifier[240,244] name="keys"
            arguments: ArrayExpression[245,248]
              elements: Literal[246,247] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export function e(g, l) {
  return [
    Object.keys([10, , 30]),
    Object.values([10, , 30]),
    Object.entries([10, , 30]),
    Object.keys("ab"),
    Object.entries("a"),
    Object.keys([g()]),
    Object.keys([...l]),
    Object.keys?.([1])
  ];
}
export function s(Object) {
  return Object.keys([1]);
}
```

## prints {"mode":"minify"}: code

```
export function e(g,l){return[Object.keys([10,,30]),Object.values([10,,30]),Object.entries([10,,30]),Object.keys("ab"),Object.entries("a"),Object.keys([g()]),Object.keys([...l]),Object.keys?.([1])]}export function s(Object){return Object.keys([1])}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true}: code

```
export function e(t,c){return[["0","2"],[10,30],[["0",10],["2",30]],["0","1"],[["0","a"]],Object.keys([t()]),Object.keys([...c]),Object.keys?.([1])]}export function s(t){return t.keys([1])}
```

## prints {"mode":"copy"}: code

```
export function e(g,l){return [Object.keys([10,,30]),Object.values([10,,30]),Object.entries([10,,30]),Object.keys("ab"),Object.entries("a"),Object.keys([g()]),Object.keys([...l]),Object.keys?.([1])]} export function s(Object){return Object.keys([1])}
```
