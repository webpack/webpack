## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportDefaultDeclaration[0,21]
    declaration: Identifier[15,20] name="using"
```

## prints {"mode":"beautify"}: code

```
export default using;
```

## prints {"mode":"copy"}: code

```
export default using;

```
