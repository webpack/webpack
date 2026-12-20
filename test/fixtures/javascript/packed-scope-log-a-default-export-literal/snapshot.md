## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExportDefaultDeclaration[0,17]
    declaration: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
export default 1;
```

## prints {"mode":"copy"}: code

```
export default 1;

```
