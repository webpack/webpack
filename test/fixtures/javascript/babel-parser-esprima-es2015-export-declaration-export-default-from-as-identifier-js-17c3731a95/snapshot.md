## tokenizes: tokens

```
export[0,6] default[7,14] name[15,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportDefaultDeclaration[0,20]
    declaration: Identifier[15,19] name="from"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default from;
```
