## tokenizes: tokens

```
export[0,6] default[7,14] num[15,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportDefaultDeclaration[0,18]
    declaration: Literal[15,17] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
export default 42;
```

## prints {"mode":"copy"}: code

```
export default 42;

```
