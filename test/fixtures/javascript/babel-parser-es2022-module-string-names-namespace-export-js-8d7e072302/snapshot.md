## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] string[12,17|13,16]="忠恕。" name[18,22] string[23,34|24,33]="Confucius" ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportAllDeclaration[0,35]
    exported: Literal[12,17] value="忠恕。" raw="\"忠恕。\""
    source: Literal[23,34] value="Confucius" raw="\"Confucius\""
```

## prints {"mode":"beautify"}: code

```
export * as "忠恕。" from "Confucius";
```

## prints {"mode":"minify"}: code

```
export*as"忠恕。"from"Confucius";
```

## prints {"mode":"copy"}: code

```
export * as "忠恕。" from "Confucius";

```
