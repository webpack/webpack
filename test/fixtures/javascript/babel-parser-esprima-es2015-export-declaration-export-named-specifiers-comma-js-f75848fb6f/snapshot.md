## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] export[9,15] {[16,17] name[17,20] ,[20,21] name[22,25] ,[25,26] }[26,27] ;[27,28] var[29,32] name[33,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="bar"
  body[1]: ExportNamedDeclaration[9,28]
    specifiers[0]: ExportSpecifier[17,20]
      local: Identifier[17,20] name="foo"
      exported: Identifier[17,20] name="foo"
    specifiers[1]: ExportSpecifier[22,25]
      local: Identifier[22,25] name="bar"
      exported: Identifier[22,25] name="bar"
  body[2]: VariableDeclaration[29,37] kind="var"
    declarations: VariableDeclarator[33,36]
      id: Identifier[33,36] name="foo"
```

## prints {"mode":"beautify"}: code

```
var bar;
export { foo, bar };
var foo;
```

## prints {"mode":"minify"}: code

```
var bar;export{foo,bar};var foo;
```

## prints {"mode":"copy"}: code

```
var bar;
export {foo, bar,};
var foo;

```
