## tokenizes: tokens

```
export[0,6] default[7,14] name[15,24]="from" ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportDefaultDeclaration[0,25]
    declaration: Identifier[15,24] name="from"
```

## prints {"mode":"beautify"}: code

```
export default from;
```

## prints {"mode":"copy"}: code

```
export default \u{66}rom;

```
