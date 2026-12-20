## tokenizes: tokens

```
export[0,6] default[7,14] name[15,23] name[24,35]="classa" ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,23]
    declaration: Identifier[15,23] name="abstract"
  body[1]: ExpressionStatement[24,36]
    expression: Identifier[24,35] name="classa"
```

## prints {"mode":"beautify"}: code

```
export default abstract;
classa;
```

## prints {"mode":"minify"}: code

```
export default abstract;classa;
```

## prints {"mode":"copy"}: code

```
export default abstract
class\u{61};

```
