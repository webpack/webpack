## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,15|13,14]="İ" .[15,16] name[16,27] ([27,28] )[28,29] .[29,30] name[30,40] ([40,41] num[41,42] )[42,43] )[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] string[58,61|59,60]="ı" .[61,62] name[62,73] ([73,74] )[74,75] )[75,76] ;[76,77] name[78,85] .[85,86] name[86,89] ([89,90] string[90,93|91,92]="ß" .[93,94] name[94,105] ([105,106] )[106,107] )[107,108] ;[108,109] name[110,117] .[117,118] name[118,121] ([121,122] string[122,126|123,125]="σς" .[126,127] name[127,138] ([138,139] )[139,140] )[140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] string[155,159|156,158]="ΣΣ" .[159,160] name[160,171] ([171,172] )[172,173] )[173,174] ;[174,175] name[176,183] .[183,184] name[184,187] ([187,188] string[188,192|189,191]="İ" .[192,193] name[193,204] ([204,205] )[205,206] )[206,207] ;[207,208] name[209,216] .[216,217] name[217,220] ([220,221] string[221,224|222,223]="Ƀ" .[224,225] name[225,236] ([236,237] )[237,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,43]
        callee: MemberExpression[12,40]
          object: CallExpression[12,29]
            callee: MemberExpression[12,27]
              object: Literal[12,15] value="İ" raw="\"İ\""
              property: Identifier[16,27] name="toLowerCase"
          property: Identifier[30,40] name="charCodeAt"
        arguments: Literal[41,42] value=0 raw="0"
  body[1]: ExpressionStatement[46,77]
    expression: CallExpression[46,76]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: CallExpression[58,75]
        callee: MemberExpression[58,73]
          object: Literal[58,61] value="ı" raw="\"ı\""
          property: Identifier[62,73] name="toUpperCase"
  body[2]: ExpressionStatement[78,109]
    expression: CallExpression[78,108]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments: CallExpression[90,107]
        callee: MemberExpression[90,105]
          object: Literal[90,93] value="ß" raw="\"ß\""
          property: Identifier[94,105] name="toUpperCase"
  body[3]: ExpressionStatement[110,142]
    expression: CallExpression[110,141]
      callee: MemberExpression[110,121]
        object: Identifier[110,117] name="console"
        property: Identifier[118,121] name="log"
      arguments: CallExpression[122,140]
        callee: MemberExpression[122,138]
          object: Literal[122,126] value="σς" raw="\"σς\""
          property: Identifier[127,138] name="toUpperCase"
  body[4]: ExpressionStatement[143,175]
    expression: CallExpression[143,174]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: CallExpression[155,173]
        callee: MemberExpression[155,171]
          object: Literal[155,159] value="ΣΣ" raw="\"ΣΣ\""
          property: Identifier[160,171] name="toLowerCase"
  body[5]: ExpressionStatement[176,208]
    expression: CallExpression[176,207]
      callee: MemberExpression[176,187]
        object: Identifier[176,183] name="console"
        property: Identifier[184,187] name="log"
      arguments: CallExpression[188,206]
        callee: MemberExpression[188,204]
          object: Literal[188,192] value="İ" raw="\"İ\""
          property: Identifier[193,204] name="toUpperCase"
  body[6]: ExpressionStatement[209,240]
    expression: CallExpression[209,239]
      callee: MemberExpression[209,220]
        object: Identifier[209,216] name="console"
        property: Identifier[217,220] name="log"
      arguments: CallExpression[221,238]
        callee: MemberExpression[221,236]
          object: Literal[221,224] value="Ƀ" raw="\"Ƀ\""
          property: Identifier[225,236] name="toLowerCase"
```

## prints {"mode":"beautify"}: code

```
console.log("İ".toLowerCase().charCodeAt(0));
console.log("ı".toUpperCase());
console.log("ß".toUpperCase());
console.log("σς".toUpperCase());
console.log("ΣΣ".toLowerCase());
console.log("İ".toUpperCase());
console.log("Ƀ".toLowerCase());
```

## prints {"mode":"minify"}: code

```
console.log("İ".toLowerCase().charCodeAt(0));console.log("ı".toUpperCase());console.log("ß".toUpperCase());console.log("σς".toUpperCase());console.log("ΣΣ".toLowerCase());console.log("İ".toUpperCase());console.log("Ƀ".toLowerCase());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
console.log(105),console.log("I"),console.log("SS"),console.log("ΣΣ"),console.log("ΣΣ".toLowerCase()),console.log("İ".toUpperCase()),console.log("Ƀ".toLowerCase());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(105),console.log("I"),console.log("SS"),console.log("ΣΣ"),console.log("ΣΣ".toLowerCase()),console.log("İ".toUpperCase()),console.log("Ƀ".toLowerCase());
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
console.log(105),console.log("I"),console.log("SS"),console.log("ΣΣ"),console.log("ΣΣ".toLowerCase()),console.log("İ".toUpperCase()),console.log("Ƀ".toLowerCase());
```

## prints {"mode":"copy"}: code

```
console.log("İ".toLowerCase().charCodeAt(0));
console.log("ı".toUpperCase());
console.log("ß".toUpperCase());
console.log("σς".toUpperCase());
console.log("ΣΣ".toLowerCase());
console.log("İ".toUpperCase());
console.log("Ƀ".toLowerCase());

```
