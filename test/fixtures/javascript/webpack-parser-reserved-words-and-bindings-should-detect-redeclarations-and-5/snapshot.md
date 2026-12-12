## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] var[14,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="x"
      exported: Identifier[9,10] name="x"
  body[1]: VariableDeclaration[14,20] kind="var"
    declarations: VariableDeclarator[18,19]
      id: Identifier[18,19] name="x"
```

## prints {"mode":"beautify"}: code

```
export { x };
var x;
```

## prints {"mode":"minify"}: code

```
export{x};var x;
```

## prints {"mode":"copy"}: code

```
export { x }; var x;
```
