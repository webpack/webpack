## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,16] sourceType="module"
  body: TSExportAssignment[0,15]
    expression: Identifier[9,14] name="value"
```

## prints {"typescript":true,"mode":"beautify"}: code

```
export = value;
```

## prints {"typescript":true,"mode":"minify"}: code

```
export=value;
```
