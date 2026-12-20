## tokenizes: tokens

```
export[0,6] const[7,12] {[13,14] name[15,18] }[19,20] =[21,22] name[23,26] ;[26,27] export[28,34] const[35,40] {[41,42] name[43,46] :[46,47] name[48,52] }[53,54] =[55,56] name[57,60] ;[60,61] export[62,68] const[69,74] {[75,76] name[77,80] :[80,81] {[82,83] name[84,87] }[88,89] }[90,91] =[92,93] name[94,97] ;[97,98] export[99,105] const[106,111] {[112,113] name[114,117] :[117,118] {[119,120] name[121,124] :[124,125] {[127,128] name[129,132] }[133,134] }[135,136] }[137,138] =[139,140] name[141,144] ;[144,145] export[146,152] const[153,158] {[159,160] name[161,164] :[164,165] {[166,167] name[168,171] :[171,172] {[174,175] name[176,180] }[181,182] }[183,184] ,[184,185] name[186,190] }[191,192] =[193,194] name[195,198] ;[198,199] export[200,206] const[207,212] [[213,214] name[214,218] ][218,219] =[220,221] name[222,225] ;[225,226] export[227,233] const[234,239] [[240,241] [[241,242] name[242,246] ][246,247] ][247,248] =[249,250] name[251,254] ;[254,255] export[256,262] const[263,268] [[269,270] {[270,271] name[272,275] :[275,276] [[277,278] name[278,282] ][282,283] }[284,285] ,[285,286] {[287,288] name[289,293] :[293,294] [[295,296] name[296,300] ][300,301] }[302,303] ][303,304] =[305,306] name[307,310] ;[310,311] export[312,318] const[319,324] {[325,326] name[327,330] :[330,331] {[332,333] name[334,337] :[337,338] {[339,340] name[341,345] }[346,347] }[348,349] ,[349,350] name[351,355] :[355,356] {[357,358] name[359,363] :[363,364] [[365,366] name[366,370] ][370,371] }[371,372] }[373,374] =[375,376] name[377,380] ;[380,381] export[382,388] const[389,394] {[395,396] name[397,400] :[400,401] {[402,403] name[404,407] :[407,408] {[409,410] name[411,415] }[416,417] }[418,419] ,[419,420] name[421,425] :[425,426] {[427,428] name[429,433] :[433,434] [[435,436] {[436,437] name[437,441] }[441,442] ][442,443] }[443,444] }[445,446] =[447,448] name[449,452] ;[452,453] export[454,460] const[461,466] {[467,468] name[469,472] }[473,474] =[475,476] name[477,480] ;[480,481] export[482,488] const[489,494] {[495,496] name[497,500] :[500,501] [[502,503] ,[504,505] ,[505,506] name[507,511] ][512,513] }[514,515] =[516,517] name[518,521] ;[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: ExportNamedDeclaration[0,27]
    declaration: VariableDeclaration[7,27] kind="const"
      declarations: VariableDeclarator[13,26]
        id: ObjectPattern[13,20]
          properties: Property[15,18] shorthand kind="init"
            key: Identifier[15,18] name="foo"
            value: Identifier[15,18] name="foo"
        init: Identifier[23,26] name="bar"
  body[1]: ExportNamedDeclaration[28,61]
    declaration: VariableDeclaration[35,61] kind="const"
      declarations: VariableDeclarator[41,60]
        id: ObjectPattern[41,54]
          properties: Property[43,52] kind="init"
            key: Identifier[43,46] name="foo"
            value: Identifier[48,52] name="foo2"
        init: Identifier[57,60] name="bar"
  body[2]: ExportNamedDeclaration[62,98]
    declaration: VariableDeclaration[69,98] kind="const"
      declarations: VariableDeclarator[75,97]
        id: ObjectPattern[75,91]
          properties: Property[77,89] kind="init"
            key: Identifier[77,80] name="foo"
            value: ObjectPattern[82,89]
              properties: Property[84,87] shorthand kind="init"
                key: Identifier[84,87] name="baz"
                value: Identifier[84,87] name="baz"
        init: Identifier[94,97] name="bar"
  body[3]: ExportNamedDeclaration[99,145]
    declaration: VariableDeclaration[106,145] kind="const"
      declarations: VariableDeclarator[112,144]
        id: ObjectPattern[112,138]
          properties: Property[114,136] kind="init"
            key: Identifier[114,117] name="foo"
            value: ObjectPattern[119,136]
              properties: Property[121,134] kind="init"
                key: Identifier[121,124] name="baz"
                value: ObjectPattern[127,134]
                  properties: Property[129,132] shorthand kind="init"
                    key: Identifier[129,132] name="qux"
                    value: Identifier[129,132] name="qux"
        init: Identifier[141,144] name="bar"
  body[4]: ExportNamedDeclaration[146,199]
    declaration: VariableDeclaration[153,199] kind="const"
      declarations: VariableDeclarator[159,198]
        id: ObjectPattern[159,192]
          properties[0]: Property[161,184] kind="init"
            key: Identifier[161,164] name="foo"
            value: ObjectPattern[166,184]
              properties: Property[168,182] kind="init"
                key: Identifier[168,171] name="baz"
                value: ObjectPattern[174,182]
                  properties: Property[176,180] shorthand kind="init"
                    key: Identifier[176,180] name="qux2"
                    value: Identifier[176,180] name="qux2"
          properties[1]: Property[186,190] shorthand kind="init"
            key: Identifier[186,190] name="foo3"
            value: Identifier[186,190] name="foo3"
        init: Identifier[195,198] name="bar"
  body[5]: ExportNamedDeclaration[200,226]
    declaration: VariableDeclaration[207,226] kind="const"
      declarations: VariableDeclarator[213,225]
        id: ArrayPattern[213,219]
          elements: Identifier[214,218] name="foo4"
        init: Identifier[222,225] name="bar"
  body[6]: ExportNamedDeclaration[227,255]
    declaration: VariableDeclaration[234,255] kind="const"
      declarations: VariableDeclarator[240,254]
        id: ArrayPattern[240,248]
          elements: ArrayPattern[241,247]
            elements: Identifier[242,246] name="baz2"
        init: Identifier[251,254] name="bar"
  body[7]: ExportNamedDeclaration[256,311]
    declaration: VariableDeclaration[263,311] kind="const"
      declarations: VariableDeclarator[269,310]
        id: ArrayPattern[269,304]
          elements[0]: ObjectPattern[270,285]
            properties: Property[272,283] kind="init"
              key: Identifier[272,275] name="foo"
              value: ArrayPattern[277,283]
                elements: Identifier[278,282] name="baz3"
          elements[1]: ObjectPattern[287,303]
            properties: Property[289,301] kind="init"
              key: Identifier[289,293] name="foo2"
              value: ArrayPattern[295,301]
                elements: Identifier[296,300] name="baz4"
        init: Identifier[307,310] name="bar"
  body[8]: ExportNamedDeclaration[312,381]
    declaration: VariableDeclaration[319,381] kind="const"
      declarations: VariableDeclarator[325,380]
        id: ObjectPattern[325,374]
          properties[0]: Property[327,349] kind="init"
            key: Identifier[327,330] name="foo"
            value: ObjectPattern[332,349]
              properties: Property[334,347] kind="init"
                key: Identifier[334,337] name="baz"
                value: ObjectPattern[339,347]
                  properties: Property[341,345] shorthand kind="init"
                    key: Identifier[341,345] name="qux3"
                    value: Identifier[341,345] name="qux3"
          properties[1]: Property[351,372] kind="init"
            key: Identifier[351,355] name="foo2"
            value: ObjectPattern[357,372]
              properties: Property[359,371] kind="init"
                key: Identifier[359,363] name="baz2"
                value: ArrayPattern[365,371]
                  elements: Identifier[366,370] name="qux4"
        init: Identifier[377,380] name="bar"
  body[9]: ExportNamedDeclaration[382,453]
    declaration: VariableDeclaration[389,453] kind="const"
      declarations: VariableDeclarator[395,452]
        id: ObjectPattern[395,446]
          properties[0]: Property[397,419] kind="init"
            key: Identifier[397,400] name="foo"
            value: ObjectPattern[402,419]
              properties: Property[404,417] kind="init"
                key: Identifier[404,407] name="baz"
                value: ObjectPattern[409,417]
                  properties: Property[411,415] shorthand kind="init"
                    key: Identifier[411,415] name="qux5"
                    value: Identifier[411,415] name="qux5"
          properties[1]: Property[421,444] kind="init"
            key: Identifier[421,425] name="foo2"
            value: ObjectPattern[427,444]
              properties: Property[429,443] kind="init"
                key: Identifier[429,433] name="baz2"
                value: ArrayPattern[435,443]
                  elements: ObjectPattern[436,442]
                    properties: Property[437,441] shorthand kind="init"
                      key: Identifier[437,441] name="qux6"
                      value: Identifier[437,441] name="qux6"
        init: Identifier[449,452] name="bar"
  body[10]: ExportNamedDeclaration[454,481]
    declaration: VariableDeclaration[461,481] kind="const"
      declarations: VariableDeclarator[467,480]
        id: ObjectPattern[467,474]
          properties: Property[469,472] shorthand kind="init"
            key: Identifier[469,472] name="Foo"
            value: Identifier[469,472] name="Foo"
        init: Identifier[477,480] name="bar"
  body[11]: ExportNamedDeclaration[482,522]
    declaration: VariableDeclaration[489,522] kind="const"
      declarations: VariableDeclarator[495,521]
        id: ObjectPattern[495,515]
          properties: Property[497,513] kind="init"
            key: Identifier[497,500] name="foo"
            value: ArrayPattern[502,513]
              elements[0]: null
              elements[1]: null
              elements[2]: Identifier[507,511] name="qux7"
        init: Identifier[518,521] name="bar"
```

## prints {"mode":"beautify"}: code

```
export const { foo } = bar;
export const { foo: foo2 } = bar;
export const { foo: { baz } } = bar;
export const { foo: { baz: { qux } } } = bar;
export const { foo: { baz: { qux2 } }, foo3 } = bar;
export const [foo4] = bar;
export const [[baz2]] = bar;
export const [{ foo: [baz3] }, { foo2: [baz4] }] = bar;
export const { foo: { baz: { qux3 } }, foo2: { baz2: [qux4] } } = bar;
export const { foo: { baz: { qux5 } }, foo2: { baz2: [{ qux6 }] } } = bar;
export const { Foo } = bar;
export const { foo: [, , qux7] } = bar;
```

## prints {"mode":"minify"}: code

```
export const{foo}=bar;export const{foo:foo2}=bar;export const{foo:{baz}}=bar;export const{foo:{baz:{qux}}}=bar;export const{foo:{baz:{qux2}},foo3}=bar;export const[foo4]=bar;export const[[baz2]]=bar;export const[{foo:[baz3]},{foo2:[baz4]}]=bar;export const{foo:{baz:{qux3}},foo2:{baz2:[qux4]}}=bar;export const{foo:{baz:{qux5}},foo2:{baz2:[{qux6}]}}=bar;export const{Foo}=bar;export const{foo:[,,qux7]}=bar;
```

## prints {"mode":"copy"}: code

```
export const { foo } = bar;
export const { foo: foo2 } = bar;
export const { foo: { baz } } = bar;
export const { foo: { baz:  { qux } } } = bar;
export const { foo: { baz:  { qux2 } }, foo3 } = bar;
export const [foo4] = bar;
export const [[baz2]] = bar;
export const [{ foo: [baz3] }, { foo2: [baz4] }] = bar;
export const { foo: { baz: { qux3 } }, foo2: { baz2: [qux4]} } = bar;
export const { foo: { baz: { qux5 } }, foo2: { baz2: [{qux6}]} } = bar;
export const { Foo } = bar;
export const { foo: [ ,, qux7 ] } = bar;

```
