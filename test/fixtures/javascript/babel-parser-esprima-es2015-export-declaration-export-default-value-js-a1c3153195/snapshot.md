## tokenizes: tokens

```
export[0,6] default[7,14] name[15,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportDefaultDeclaration[0,19]
    declaration: Identifier[15,18] name="foo"
```

## prints {"mode":"beautify"}: code

```
export default foo;
```

## prints {"mode":"copy"}: code

```
export default foo;

```
