## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,15|13,14]="Σ" .[15,16] name[16,27] ([27,28] )[28,29] ,[29,30] string[31,35|32,34]="Σα" .[35,36] name[36,47] ([47,48] )[48,49] ,[49,50] string[51,55|52,54]="σς" .[55,56] name[56,67] ([67,68] )[68,69] )[69,70] ;[70,71] name[72,79] .[79,80] name[80,83] ([83,84] string[84,88|85,87]="ΣΣ" .[88,89] name[89,100] ([100,101] )[101,102] ,[102,103] string[104,110|105,109]="ΑΣ Σ" .[110,111] name[111,122] ([122,123] )[123,124] ,[124,125] string[126,133|127,132]="ΟΔΟΣ." .[133,134] name[134,145] ([145,146] )[146,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ExpressionStatement[0,71]
    expression: CallExpression[0,70]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: CallExpression[12,29]
        callee: MemberExpression[12,27]
          object: Literal[12,15] value="Σ" raw="\"Σ\""
          property: Identifier[16,27] name="toLowerCase"
      arguments[1]: CallExpression[31,49]
        callee: MemberExpression[31,47]
          object: Literal[31,35] value="Σα" raw="\"Σα\""
          property: Identifier[36,47] name="toLowerCase"
      arguments[2]: CallExpression[51,69]
        callee: MemberExpression[51,67]
          object: Literal[51,55] value="σς" raw="\"σς\""
          property: Identifier[56,67] name="toUpperCase"
  body[1]: ExpressionStatement[72,149]
    expression: CallExpression[72,148]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments[0]: CallExpression[84,102]
        callee: MemberExpression[84,100]
          object: Literal[84,88] value="ΣΣ" raw="\"ΣΣ\""
          property: Identifier[89,100] name="toLowerCase"
      arguments[1]: CallExpression[104,124]
        callee: MemberExpression[104,122]
          object: Literal[104,110] value="ΑΣ Σ" raw="\"ΑΣ Σ\""
          property: Identifier[111,122] name="toLowerCase"
      arguments[2]: CallExpression[126,147]
        callee: MemberExpression[126,145]
          object: Literal[126,133] value="ΟΔΟΣ." raw="\"ΟΔΟΣ.\""
          property: Identifier[134,145] name="toLowerCase"
```

## prints {"mode":"beautify"}: code

```
console.log("Σ".toLowerCase(), "Σα".toLowerCase(), "σς".toUpperCase());
console.log("ΣΣ".toLowerCase(), "ΑΣ Σ".toLowerCase(), "ΟΔΟΣ.".toLowerCase());
```

## prints {"mode":"minify"}: code

```
console.log("Σ".toLowerCase(),"Σα".toLowerCase(),"σς".toUpperCase());console.log("ΣΣ".toLowerCase(),"ΑΣ Σ".toLowerCase(),"ΟΔΟΣ.".toLowerCase());
```

## prints {"mode":"minify","mangle":false}: code

```
console.log("σ","σα","ΣΣ"),console.log("ΣΣ".toLowerCase(),"ΑΣ Σ".toLowerCase(),"ΟΔΟΣ.".toLowerCase());
```

## prints {"mode":"copy"}: code

```
console.log("Σ".toLowerCase(), "Σα".toLowerCase(), "σς".toUpperCase());
console.log("ΣΣ".toLowerCase(), "ΑΣ Σ".toLowerCase(), "ΟΔΟΣ.".toLowerCase());

```
