## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] name[12,14] default[15,22] }[22,23] ;[23,24] var[25,28] name[29,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExportNamedDeclaration[0,24]
    specifiers: ExportSpecifier[8,22]
      local: Identifier[8,11] name="foo"
      exported: Identifier[15,22] name="default"
  body[1]: VariableDeclaration[25,33] kind="var"
    declarations: VariableDeclarator[29,32]
      id: Identifier[29,32] name="foo"
```

## prints {"mode":"beautify"}: code

```
export { foo as default };
var foo;
```

## prints {"mode":"minify"}: code

```
export{foo as default};var foo;
```

## prints {"mode":"copy"}: code

```
export {foo as default};
var foo;

```
