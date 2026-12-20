## tokenizes: tokens

```
export[0,6] default[7,14] regexp[15,20|16,19]=/foo/ end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportDefaultDeclaration[0,20]
    declaration: Literal[15,20] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
export default /foo/;
```

## prints {"mode":"minify"}: code

```
export default/foo/;
```

## prints {"mode":"copy"}: code

```
export default /foo/
```
