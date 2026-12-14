## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,21|13,20]="İ" .[21,22] name[22,33] ([33,34] )[34,35] )[35,36] ;[36,37] name[38,45] .[45,46] name[46,49] ([49,50] string[50,59|51,58]="İ" .[59,60] name[60,71] ([71,72] )[72,73] )[73,74] ;[74,75] name[76,83] .[83,84] name[84,87] ([87,88] string[88,96|89,95]="İ" .[96,97] name[97,108] ([108,109] )[109,110] .[110,111] name[111,122] ([122,123] )[123,124] )[124,125] ;[125,126] name[127,134] .[134,135] name[135,138] ([138,139] string[139,153|140,152]="ΟΣ" .[153,154] name[154,165] ([165,166] )[166,167] )[167,168] ;[168,169] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: CallExpression[0,36]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,35]
        callee: MemberExpression[12,33]
          object: Literal[12,21] value="İ" raw="\"I\\u0307\""
          property: Identifier[22,33] name="toLowerCase"
  body[1]: ExpressionStatement[38,75]
    expression: CallExpression[38,74]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: CallExpression[50,73]
        callee: MemberExpression[50,71]
          object: Literal[50,59] value="İ" raw="\"I\\u0307\""
          property: Identifier[60,71] name="toUpperCase"
  body[2]: ExpressionStatement[76,126]
    expression: CallExpression[76,125]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments: CallExpression[88,124]
        callee: MemberExpression[88,122]
          object: CallExpression[88,110]
            callee: MemberExpression[88,108]
              object: Literal[88,96] value="İ" raw="\"\\u0130\""
              property: Identifier[97,108] name="toLowerCase"
          property: Identifier[111,122] name="toUpperCase"
  body[3]: ExpressionStatement[127,169]
    expression: CallExpression[127,168]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments: CallExpression[139,167]
        callee: MemberExpression[139,165]
          object: Literal[139,153] value="ΟΣ" raw="\"\\u039f\\u03a3\""
          property: Identifier[154,165] name="toLowerCase"
```

## prints {"mode":"beautify"}: code

```
console.log("İ".toLowerCase());
console.log("İ".toUpperCase());
console.log("İ".toLowerCase().toUpperCase());
console.log("ΟΣ".toLowerCase());
```

## prints {"mode":"minify"}: code

```
console.log("İ".toLowerCase());console.log("İ".toUpperCase());console.log("İ".toLowerCase().toUpperCase());console.log("ΟΣ".toLowerCase());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("i̇"),console.log("İ"),console.log("İ"),console.log("ΟΣ".toLowerCase());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
console.log("i̇"),console.log("İ"),console.log("İ"),console.log("ΟΣ".toLowerCase());
```

## prints {"mode":"copy"}: code

```
console.log("I\u0307".toLowerCase());
console.log("I\u0307".toUpperCase());
console.log("\u0130".toLowerCase().toUpperCase());
console.log("\u039f\u03a3".toLowerCase());

```
