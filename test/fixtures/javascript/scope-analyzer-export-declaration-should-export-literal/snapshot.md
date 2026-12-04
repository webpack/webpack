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

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default 42;
```
