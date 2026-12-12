## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] num[4,5] ,[5,6] ,[6,7] num[7,8] ][8,9] .[9,10] name[10,16] ([16,17] num[17,18] )[18,19] ,[19,20] [[20,21] num[21,22] ][22,23] .[23,24] name[24,30] ([30,31] [[31,32] ,[32,33] num[33,34] ][34,35] )[35,36] ,[36,37] [[37,38] num[38,39] ][39,40] .[40,41] name[41,47] ([47,48] [[48,49] ...[49,52] name[52,53] ][53,54] )[54,55] ,[55,56] [[56,57] ...[57,60] name[60,61] ][61,62] .[62,63] name[63,69] ([69,70] num[70,71] )[71,72] ,[72,73] [[73,74] name[74,75] ([75,76] )[76,77] ][77,78] .[78,79] name[79,85] ([85,86] name[86,87] ([87,88] )[88,89] ,[89,90] [[90,91] name[91,92] ([92,93] )[93,94] ][94,95] )[95,96] ,[96,97] [[97,98] num[98,99] ][99,100] .[100,101] name[101,107] ([107,108] name[108,109] )[109,110] .[110,111] name[111,117] ([117,118] num[118,119] )[119,120] ,[120,121] [[121,122] num[122,123] ][123,124] .[124,125] name[125,131] ([131,132] comment[132,140|134,138|132,134]/* num[140,141] )[141,142] ,[142,143] [[143,144] num[144,145] ][145,146] ?.[146,148] name[148,154] ([154,155] num[155,156] )[156,157] ,[157,158] [[158,159] num[159,160] ][160,161] .[161,162] name[162,168] ?.[168,170] ([170,171] num[171,172] )[172,173] ,[173,174] [[174,175] num[175,176] ][176,177] [[177,178] string[178,186|179,185]="concat" ][186,187] ([187,188] num[188,189] )[189,190] ,[190,191] [[191,192] num[192,193] ][193,194] .[194,195] name[195,201] ([201,202] name[202,203] )[203,204] .[204,205] name[205,209] ([209,210] )[210,211] ][211,212] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body: ExpressionStatement[0,212]
    expression: AssignmentExpression[0,212] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,212]
        elements[0]: CallExpression[3,19]
          callee: MemberExpression[3,16]
            object: ArrayExpression[3,9]
              elements[0]: Literal[4,5] value=1 raw="1"
              elements[1]: null
              elements[2]: Literal[7,8] value=2 raw="2"
            property: Identifier[10,16] name="concat"
          arguments: Literal[17,18] value=3 raw="3"
        elements[1]: CallExpression[20,36]
          callee: MemberExpression[20,30]
            object: ArrayExpression[20,23]
              elements: Literal[21,22] value=1 raw="1"
            property: Identifier[24,30] name="concat"
          arguments: ArrayExpression[31,35]
            elements[0]: null
            elements[1]: Literal[33,34] value=2 raw="2"
        elements[2]: CallExpression[37,55]
          callee: MemberExpression[37,47]
            object: ArrayExpression[37,40]
              elements: Literal[38,39] value=1 raw="1"
            property: Identifier[41,47] name="concat"
          arguments: ArrayExpression[48,54]
            elements: SpreadElement[49,53]
              argument: Identifier[52,53] name="a"
        elements[3]: CallExpression[56,72]
          callee: MemberExpression[56,69]
            object: ArrayExpression[56,62]
              elements: SpreadElement[57,61]
                argument: Identifier[60,61] name="a"
            property: Identifier[63,69] name="concat"
          arguments: Literal[70,71] value=1 raw="1"
        elements[4]: CallExpression[73,96]
          callee: MemberExpression[73,85]
            object: ArrayExpression[73,78]
              elements: CallExpression[74,77]
                callee: Identifier[74,75] name="f"
            property: Identifier[79,85] name="concat"
          arguments[0]: CallExpression[86,89]
            callee: Identifier[86,87] name="g"
          arguments[1]: ArrayExpression[90,95]
            elements: CallExpression[91,94]
              callee: Identifier[91,92] name="h"
        elements[5]: CallExpression[97,120]
          callee: MemberExpression[97,117]
            object: CallExpression[97,110]
              callee: MemberExpression[97,107]
                object: ArrayExpression[97,100]
                  elements: Literal[98,99] value=1 raw="1"
                property: Identifier[101,107] name="concat"
              arguments: Identifier[108,109] name="y"
            property: Identifier[111,117] name="concat"
          arguments: Literal[118,119] value=2 raw="2"
        elements[6]: CallExpression[121,142]
          callee: MemberExpression[121,131]
            object: ArrayExpression[121,124]
              elements: Literal[122,123] value=1 raw="1"
            property: Identifier[125,131] name="concat"
          arguments: Literal[140,141] value=2 raw="2"
        elements[7]: ChainExpression[143,157]
          expression: CallExpression[143,157]
            callee: MemberExpression[143,154] optional
              object: ArrayExpression[143,146]
                elements: Literal[144,145] value=1 raw="1"
              property: Identifier[148,154] name="concat"
            arguments: Literal[155,156] value=2 raw="2"
        elements[8]: ChainExpression[158,173]
          expression: CallExpression[158,173] optional
            callee: MemberExpression[158,168]
              object: ArrayExpression[158,161]
                elements: Literal[159,160] value=1 raw="1"
              property: Identifier[162,168] name="concat"
            arguments: Literal[171,172] value=2 raw="2"
        elements[9]: CallExpression[174,190]
          callee: MemberExpression[174,187] computed
            object: ArrayExpression[174,177]
              elements: Literal[175,176] value=1 raw="1"
            property: Literal[178,186] value="concat" raw="\"concat\""
          arguments: Literal[188,189] value=2 raw="2"
        elements[10]: CallExpression[191,211]
          callee: MemberExpression[191,209]
            object: CallExpression[191,204]
              callee: MemberExpression[191,201]
                object: ArrayExpression[191,194]
                  elements: Literal[192,193] value=1 raw="1"
                property: Identifier[195,201] name="concat"
              arguments: Identifier[202,203] name="y"
            property: Identifier[205,209] name="join"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    [1, , 2].concat(3),
    [1].concat([, 2]),
    [1].concat([...a]),
    [...a].concat(1),
    [f()].concat(g(), [h()]),
    [1].concat(y).concat(2),
    [1].concat(2),
    [1]?.concat(2),
    [1].concat?.(2),
    [1]["concat"](2),
    [1].concat(y).join()
  ];
```

## prints {"mode":"minify"}: code

```
x=[[1,,2].concat(3),[1].concat([,2]),[1].concat([...a]),[...a].concat(1),[f()].concat(g(),[h()]),[1].concat(y).concat(2),[1].concat(2),[1]?.concat(2),[1].concat?.(2),[1]["concat"](2),[1].concat(y).join()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[1,,2].concat(3),[1].concat([,2]),[1].concat([...a]),[...a].concat(1),[f()].concat(g(),[h()]),[1].concat(y,2),[1].concat(/*! c */2),[1,2],[1].concat?.(2),[1,2],[1].concat(y).join()];
```

## prints {"mode":"copy"}: code

```
x=[[1,,2].concat(3),[1].concat([,2]),[1].concat([...a]),[...a].concat(1),[f()].concat(g(),[h()]),[1].concat(y).concat(2),[1].concat(/*! c */2),[1]?.concat(2),[1].concat?.(2),[1]["concat"](2),[1].concat(y).join()]
```
