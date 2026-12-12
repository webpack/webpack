## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,25|21,24]="mod" ;[25,26] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportAllDeclaration[0,26]
    exported: Identifier[12,14] name="ns"
    source: Literal[20,25] value="mod" raw="\"mod\""
```

## prints {"mode":"beautify"}: code

```
export * as ns from "mod";
```

## prints {"mode":"minify"}: code

```
export*as ns from"mod";
```

## prints {"mode":"copy"}: code

```
export * as ns from "mod";


```
