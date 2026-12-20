## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,25|21,24]="./a" ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportAllDeclaration[0,26]
    exported: Identifier[12,14] name="ns"
    source: Literal[20,25] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * as ns from "./a";
```

## prints {"mode":"minify"}: code

```
export*as ns from"./a";
```
