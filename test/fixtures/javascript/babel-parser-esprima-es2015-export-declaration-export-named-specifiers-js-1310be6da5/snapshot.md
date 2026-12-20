## tokenizes: tokens

```
var[0,3] name[4,7] ;[7,8] export[9,15] {[16,17] name[17,20] ,[20,21] name[22,25] }[25,26] ;[26,27] var[28,31] name[32,35] ;[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: ExportNamedDeclaration[9,27]
    specifiers[0]: ExportSpecifier[17,20]
      local: Identifier[17,20] name="foo"
      exported: Identifier[17,20] name="foo"
    specifiers[1]: ExportSpecifier[22,25]
      local: Identifier[22,25] name="bar"
      exported: Identifier[22,25] name="bar"
  body[2]: VariableDeclaration[28,36] kind="var"
    declarations: VariableDeclarator[32,35]
      id: Identifier[32,35] name="bar"
```

## prints {"mode":"beautify"}: code

```
var foo;
export { foo, bar };
var bar;
```

## prints {"mode":"minify"}: code

```
var foo;export{foo,bar};var bar;
```

## prints {"mode":"copy"}: code

```
var foo;
export {foo, bar};
var bar;

```
