## tokenizes: tokens

```
var[0,3] name[4,7] ,[7,8] name[9,12] ;[12,13] export[14,20] {[21,22] name[22,25] name[26,28] name[29,32] }[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
    declarations[1]: VariableDeclarator[9,12]
      id: Identifier[9,12] name="bar"
  body[1]: ExportNamedDeclaration[14,34]
    specifiers: ExportSpecifier[22,32]
      local: Identifier[22,25] name="foo"
      exported: Identifier[29,32] name="bar"
```

## prints {"mode":"beautify"}: code

```
var foo, bar;
export { foo as bar };
```

## prints {"mode":"minify"}: code

```
var foo,bar;export{foo as bar};
```

## prints {"mode":"copy"}: code

```
var foo, bar;
export {foo as bar};

```
