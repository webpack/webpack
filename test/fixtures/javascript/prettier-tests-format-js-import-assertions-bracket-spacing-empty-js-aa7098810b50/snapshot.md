## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,15] name[16,20] string[21,31|22,30]="bar.json" name[32,38] {[39,40] }[41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body: ExportAllDeclaration[0,42]
    exported: Identifier[12,15] name="bar"
    source: Literal[21,31] value="bar.json" raw="\"bar.json\""
```

## prints {"mode":"beautify"}: code

```
export * as bar from "bar.json";
```

## prints {"mode":"minify"}: code

```
export*as bar from"bar.json";
```

## prints {"mode":"copy"}: code

```
export * as bar from "bar.json" assert { }
```
