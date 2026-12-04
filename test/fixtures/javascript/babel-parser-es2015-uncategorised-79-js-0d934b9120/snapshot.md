## tokenizes: tokens

```
export[0,6] default[7,14] num[15,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportDefaultDeclaration[0,17]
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
