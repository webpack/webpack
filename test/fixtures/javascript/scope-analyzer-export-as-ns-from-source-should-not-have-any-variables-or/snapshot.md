## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,28|21,27]="source" end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportAllDeclaration[0,28]
    exported: Identifier[12,14] name="ns"
    source: Literal[20,28] value="source" raw="'source'"
```

## prints {"mode":"beautify"}: code

```
export * as ns from "source";
```

## prints {"mode":"minify"}: code

```
export*as ns from"source";
```

## prints {"mode":"copy"}: code

```
export * as ns from 'source'
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
```
