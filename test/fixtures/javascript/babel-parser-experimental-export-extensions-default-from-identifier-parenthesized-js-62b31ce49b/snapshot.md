## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] name[16,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportDefaultDeclaration[0,22]
    declaration: Identifier[16,20] name="from"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default from;
```
