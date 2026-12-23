## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] name[18,24] .[24,25] name[25,37] ([37,38] num[38,42] )[42,43] ,[43,44] name[49,55] .[55,56] name[56,68] ([68,69] +/-[69,70] num[70,71] )[71,72] ,[72,73] name[78,84] .[84,85] name[85,97] ([97,98] +/-[98,99] num[99,106] )[106,107] ,[107,108] name[113,119] .[119,120] name[120,132] ([132,133] num[133,138] )[138,139] ,[139,140] name[145,151] .[151,152] name[152,164] ([164,165] num[165,170] )[170,171] ,[171,172] name[177,183] .[183,184] name[184,196] ([196,197] name[197,200] )[200,201] ,[201,202] name[207,213] .[213,214] name[214,226] ([226,227] name[227,235] )[235,236] ,[236,237] name[242,248] .[248,249] name[249,261] ([261,262] +/-[262,263] name[263,271] )[271,272] ,[272,273] name[278,284] .[284,285] name[285,297] ([297,298] num[298,308] )[308,309] ,[309,310] name[315,321] .[321,322] name[322,334] ([334,335] +/-[335,336] num[336,346] )[346,347] ,[347,348] ][349,350] .[350,351] name[351,354] ([354,355] ([355,356] name[356,361] )[361,362] =>[363,365] name[366,371] .[371,372] name[372,382] ([382,383] num[383,384] )[384,385] )[385,386] .[386,387] name[387,391] ([391,392] string[392,395|393,394]="," )[395,396] )[396,397] ;[397,398] end=399
```

## parses: tree

```
Program[0,399] sourceType="module"
  body: ExpressionStatement[0,398]
    expression: CallExpression[0,397]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,396]
        callee: MemberExpression[12,391]
          object: CallExpression[12,386]
            callee: MemberExpression[12,354]
              object: ArrayExpression[12,350]
                elements[0]: CallExpression[18,43]
                  callee: MemberExpression[18,37]
                    object: Identifier[18,24] name="String"
                    property: Identifier[25,37] name="fromCharCode"
                  arguments: Literal[38,42] value=65.9 raw="65.9"
                elements[1]: CallExpression[49,72]
                  callee: MemberExpression[49,68]
                    object: Identifier[49,55] name="String"
                    property: Identifier[56,68] name="fromCharCode"
                  arguments: UnaryExpression[69,71] prefix operator="-"
                    argument: Literal[70,71] value=1 raw="1"
                elements[2]: CallExpression[78,107]
                  callee: MemberExpression[78,97]
                    object: Identifier[78,84] name="String"
                    property: Identifier[85,97] name="fromCharCode"
                  arguments: UnaryExpression[98,106] prefix operator="-"
                    argument: Literal[99,106] value=65535.9 raw="65535.9"
                elements[3]: CallExpression[113,139]
                  callee: MemberExpression[113,132]
                    object: Identifier[113,119] name="String"
                    property: Identifier[120,132] name="fromCharCode"
                  arguments: Literal[133,138] value=65536 raw="65536"
                elements[4]: CallExpression[145,171]
                  callee: MemberExpression[145,164]
                    object: Identifier[145,151] name="String"
                    property: Identifier[152,164] name="fromCharCode"
                  arguments: Literal[165,170] value=65537 raw="65537"
                elements[5]: CallExpression[177,201]
                  callee: MemberExpression[177,196]
                    object: Identifier[177,183] name="String"
                    property: Identifier[184,196] name="fromCharCode"
                  arguments: Identifier[197,200] name="NaN"
                elements[6]: CallExpression[207,236]
                  callee: MemberExpression[207,226]
                    object: Identifier[207,213] name="String"
                    property: Identifier[214,226] name="fromCharCode"
                  arguments: Identifier[227,235] name="Infinity"
                elements[7]: CallExpression[242,272]
                  callee: MemberExpression[242,261]
                    object: Identifier[242,248] name="String"
                    property: Identifier[249,261] name="fromCharCode"
                  arguments: UnaryExpression[262,271] prefix operator="-"
                    argument: Identifier[263,271] name="Infinity"
                elements[8]: CallExpression[278,309]
                  callee: MemberExpression[278,297]
                    object: Identifier[278,284] name="String"
                    property: Identifier[285,297] name="fromCharCode"
                  arguments: Literal[298,308] value=4294967361 raw="4294967361"
                elements[9]: CallExpression[315,347]
                  callee: MemberExpression[315,334]
                    object: Identifier[315,321] name="String"
                    property: Identifier[322,334] name="fromCharCode"
                  arguments: UnaryExpression[335,346] prefix operator="-"
                    argument: Literal[336,346] value=4294967231 raw="4294967231"
              property: Identifier[351,354] name="map"
            arguments: ArrowFunctionExpression[355,385] expression
              params: Identifier[356,361] name="value"
              body: CallExpression[366,385]
                callee: MemberExpression[366,382]
                  object: Identifier[366,371] name="value"
                  property: Identifier[372,382] name="charCodeAt"
                arguments: Literal[383,384] value=0 raw="0"
          property: Identifier[387,391] name="join"
        arguments: Literal[392,395] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
console.log(
  [
    String.fromCharCode(65.9),
    String.fromCharCode(-1),
    String.fromCharCode(-65535.9),
    String.fromCharCode(65536),
    String.fromCharCode(65537),
    String.fromCharCode(NaN),
    String.fromCharCode(Infinity),
    String.fromCharCode(-Infinity),
    String.fromCharCode(4294967361),
    String.fromCharCode(-4294967231)
  ].map((value) => value.charCodeAt(0))
    .join(",")
);
```

## prints {"mode":"minify"}: code

```
console.log([String.fromCharCode(65.9),String.fromCharCode(-1),String.fromCharCode(-65535.9),String.fromCharCode(65536),String.fromCharCode(65537),String.fromCharCode(NaN),String.fromCharCode(Infinity),String.fromCharCode(-Infinity),String.fromCharCode(4294967361),String.fromCharCode(-0xffffffbf)].map(value=>value.charCodeAt(0)).join(","));
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
console.log([`A`,`￿`,`\u0001`,`\\0`,`\u0001`,`\\0`,`\\0`,`\\0`,`A`,`A`].map(r=>r.charCodeAt(0)).join(`,`));
```

## prints {"mode":"copy"}: code

```
console.log([
    String.fromCharCode(65.9),
    String.fromCharCode(-1),
    String.fromCharCode(-65535.9),
    String.fromCharCode(65536),
    String.fromCharCode(65537),
    String.fromCharCode(NaN),
    String.fromCharCode(Infinity),
    String.fromCharCode(-Infinity),
    String.fromCharCode(4294967361),
    String.fromCharCode(-4294967231),
].map((value) => value.charCodeAt(0)).join(","));

```
