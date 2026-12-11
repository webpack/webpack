## tokenizes: tokens

```
export[0,6] {[7,8] name[8,11] name[12,14] default[15,22] ,[22,23] name[24,27] }[27,28] ;[28,29] var[30,33] name[34,37] ,[37,38] name[39,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExportNamedDeclaration[0,29]
    specifiers[0]: ExportSpecifier[8,22]
      local: Identifier[8,11] name="foo"
      exported: Identifier[15,22] name="default"
    specifiers[1]: ExportSpecifier[24,27]
      local: Identifier[24,27] name="bar"
      exported: Identifier[24,27] name="bar"
  body[1]: VariableDeclaration[30,43] kind="var"
    declarations[0]: VariableDeclarator[34,37]
      id: Identifier[34,37] name="foo"
    declarations[1]: VariableDeclarator[39,42]
      id: Identifier[39,42] name="bar"
```

## prints {"mode":"beautify"}: code

```
export { foo as default, bar };
var foo, bar;
```

## prints {"mode":"minify"}: code

```
export{foo as default,bar};var foo,bar;
```

## prints {"mode":"copy"}: code

```
export {foo as default, bar};
var foo, bar;

```
