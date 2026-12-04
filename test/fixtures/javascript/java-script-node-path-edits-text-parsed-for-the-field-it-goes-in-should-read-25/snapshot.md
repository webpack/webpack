## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExportDefaultDeclaration[0,17]
    declaration: Literal[15,16] value=1 raw="1"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default 1;
```
