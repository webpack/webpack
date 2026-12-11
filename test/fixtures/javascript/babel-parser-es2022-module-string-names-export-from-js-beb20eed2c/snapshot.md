## tokenizes: tokens

```
export[0,6] {[7,8] string[9,22|10,21]="學而時習之，不亦說乎？" ,[22,23] string[24,33|25,32]="吾道一以貫之。" name[34,36] string[37,42|38,41]="忠恕。" }[43,44] name[45,49] string[50,61|51,60]="Confucius" ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: ExportNamedDeclaration[0,62]
    specifiers[0]: ExportSpecifier[9,22]
      local: Literal[9,22] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
      exported: Literal[9,22] value="學而時習之，不亦說乎？" raw="\"學而時習之，不亦說乎？\""
    specifiers[1]: ExportSpecifier[24,42]
      local: Literal[24,33] value="吾道一以貫之。" raw="\"吾道一以貫之。\""
      exported: Literal[37,42] value="忠恕。" raw="\"忠恕。\""
    source: Literal[50,61] value="Confucius" raw="\"Confucius\""
```

## prints {"mode":"beautify"}: code

```
export { "學而時習之，不亦說乎？", "吾道一以貫之。" as "忠恕。" } from "Confucius";
```

## prints {"mode":"minify"}: code

```
export{"學而時習之，不亦說乎？","吾道一以貫之。"as"忠恕。"}from"Confucius";
```

## prints {"mode":"copy"}: code

```
export { "學而時習之，不亦說乎？", "吾道一以貫之。" as "忠恕。" } from "Confucius";

```
