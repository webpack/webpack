## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] ,[10,11] }[12,13] ;[13,14] var[15,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExportNamedDeclaration[0,14]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="a"
      exported: Identifier[9,10] name="a"
  body[1]: VariableDeclaration[15,21] kind="var"
    declarations: VariableDeclarator[19,20]
      id: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
export { a };
var a;
```

## prints {"mode":"minify"}: code

```
export{a};var a;
```

## prints {"mode":"copy"}: code

```
export { a, }; var a;
```
