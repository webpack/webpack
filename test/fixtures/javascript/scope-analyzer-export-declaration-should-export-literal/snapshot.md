## tokenizes: tokens

```
export[0,6] default[7,14] num[15,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportDefaultDeclaration[0,18]
    declaration: Literal[15,17] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
export default 42;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
```
