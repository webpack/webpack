## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] ][4,5] [[5,6] string[6,14|7,13]="concat" ][14,15] ([15,16] num[16,17] )[17,18] ,[18,19] string[19,21|20,20]="" [[21,22] string[22,30|23,29]="concat" ][30,31] ([31,32] num[32,33] )[33,34] ,[34,35] !/~[35,36] num[36,37] [[37,38] string[38,48|39,47]="toString" ][48,49] ([49,50] )[50,51] ,[51,52] string[52,56|53,55]="ab" [[56,57] string[57,65|58,64]="charAt" ][65,66] ([66,67] num[67,68] )[68,69] ,[69,70] name[70,74] [[74,75] string[75,80|76,79]="abs" ][80,81] ([81,82] +/-[82,83] num[83,84] )[84,85] ,[85,86] [[86,87] num[87,88] ][88,89] [[89,90] name[90,91] ][91,92] ([92,93] num[93,94] )[94,95] ,[95,96] string[96,98|97,97]="" .[98,99] name[99,105] ([105,106] [[106,107] string[107,112|108,111]="abc" ][112,113] )[113,114] .[114,115] name[115,121] ([121,122] num[122,123] )[123,124] .[124,125] name[125,131] ([131,132] [[132,133] num[133,134] ,[134,135] num[135,136] ][136,137] )[137,138] ,[138,139] string[139,142|140,141]="a" .[142,143] name[143,149] ([149,150] [[150,151] name[151,152] ][152,153] )[153,154] ,[154,155] `[155,156] template[156,156] ${[156,158] [[158,159] num[159,160] ,[160,161] num[161,162] ][162,163] }[163,164] template[164,164] `[164,165] ,[165,166] `[166,167] template[167,167] ${[167,169] [[169,170] ,[170,171] num[171,172] ][172,173] }[173,174] template[174,174] `[174,175] ,[175,176] `[176,177] template[177,177] ${[177,179] [[179,180] name[180,181] ([181,182] )[182,183] ][183,184] }[184,185] template[185,185] `[185,186] ][186,187] end=188
```

## parses: tree

```
Program[0,188] sourceType="module"
  body: ExpressionStatement[0,187]
    expression: AssignmentExpression[0,187] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,187]
        elements[0]: CallExpression[3,18]
          callee: MemberExpression[3,15] computed
            object: ArrayExpression[3,5]
            property: Literal[6,14] value="concat" raw="\"concat\""
          arguments: Literal[16,17] value=1 raw="1"
        elements[1]: CallExpression[19,34]
          callee: MemberExpression[19,31] computed
            object: Literal[19,21] raw="\"\""
            property: Literal[22,30] value="concat" raw="\"concat\""
          arguments: Literal[32,33] value=1 raw="1"
        elements[2]: UnaryExpression[35,51] prefix operator="!"
          argument: CallExpression[36,51]
            callee: MemberExpression[36,49] computed
              object: Literal[36,37] value=1 raw="1"
              property: Literal[38,48] value="toString" raw="\"toString\""
        elements[3]: CallExpression[52,69]
          callee: MemberExpression[52,66] computed
            object: Literal[52,56] value="ab" raw="\"ab\""
            property: Literal[57,65] value="charAt" raw="\"charAt\""
          arguments: Literal[67,68] value=1 raw="1"
        elements[4]: CallExpression[70,85]
          callee: MemberExpression[70,81] computed
            object: Identifier[70,74] name="Math"
            property: Literal[75,80] value="abs" raw="\"abs\""
          arguments: UnaryExpression[82,84] prefix operator="-"
            argument: Literal[83,84] value=2 raw="2"
        elements[5]: CallExpression[86,95]
          callee: MemberExpression[86,92] computed
            object: ArrayExpression[86,89]
              elements: Literal[87,88] value=1 raw="1"
            property: Identifier[90,91] name="c"
          arguments: Literal[93,94] value=2 raw="2"
        elements[6]: CallExpression[96,138]
          callee: MemberExpression[96,131]
            object: CallExpression[96,124]
              callee: MemberExpression[96,121]
                object: CallExpression[96,114]
                  callee: MemberExpression[96,105]
                    object: Literal[96,98] raw="\"\""
                    property: Identifier[99,105] name="concat"
                  arguments: ArrayExpression[106,113]
                    elements: Literal[107,112] value="abc" raw="\"abc\""
                property: Identifier[115,121] name="concat"
              arguments: Literal[122,123] value=1 raw="1"
            property: Identifier[125,131] name="concat"
          arguments: ArrayExpression[132,137]
            elements[0]: Literal[133,134] value=2 raw="2"
            elements[1]: Literal[135,136] value=3 raw="3"
        elements[7]: CallExpression[139,154]
          callee: MemberExpression[139,149]
            object: Literal[139,142] value="a" raw="\"a\""
            property: Identifier[143,149] name="concat"
          arguments: ArrayExpression[150,153]
            elements: Identifier[151,152] name="b"
        elements[8]: TemplateLiteral[155,165]
          quasis[0]: TemplateElement[156,156] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[164,164] value={"raw":"","cooked":""} tail
          expressions: ArrayExpression[158,163]
            elements[0]: Literal[159,160] value=1 raw="1"
            elements[1]: Literal[161,162] value=2 raw="2"
        elements[9]: TemplateLiteral[166,175]
          quasis[0]: TemplateElement[167,167] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[174,174] value={"raw":"","cooked":""} tail
          expressions: ArrayExpression[169,173]
            elements[0]: null
            elements[1]: Literal[171,172] value=1 raw="1"
        elements[10]: TemplateLiteral[176,186]
          quasis[0]: TemplateElement[177,177] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[185,185] value={"raw":"","cooked":""} tail
          expressions: ArrayExpression[179,184]
            elements: CallExpression[180,183]
              callee: Identifier[180,181] name="f"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    []["concat"](1),
    ""["concat"](1),
    !1["toString"](),
    "ab"["charAt"](1),
    Math["abs"](-2),
    [1][c](2),
    "".concat(["abc"]).concat(1).concat([2, 3]),
    "a".concat([b]),
    `${[1, 2]}`,
    `${[, 1]}`,
    `${[f()]}`
  ];
```

## prints {"mode":"minify"}: code

```
x=[[]["concat"](1),""["concat"](1),!1["toString"](),"ab"["charAt"](1),Math["abs"](-2),[1][c](2),"".concat(["abc"]).concat(1).concat([2,3]),"a".concat([b]),`${[1,2]}`,`${[,1]}`,`${[f()]}`];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[1],"1",!1,"b",2,[1][c](2),"abc12,3","a".concat([b]),"1,2",`${[,1]}`,`${[f()]}`];
```

## prints {"mode":"copy"}: code

```
x=[[]["concat"](1),""["concat"](1),!1["toString"](),"ab"["charAt"](1),Math["abs"](-2),[1][c](2),"".concat(["abc"]).concat(1).concat([2,3]),"a".concat([b]),`${[1,2]}`,`${[,1]}`,`${[f()]}`]

```
