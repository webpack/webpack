## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] export[9,15] {[16,17] name[17,20] }[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="let"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
  body[1]: ExportNamedDeclaration[9,22]
    specifiers: ExportSpecifier[17,20]
      local: Identifier[17,20] name="foo"
      exported: Identifier[17,20] name="foo"
```

## prints {"mode":"beautify"}: code

```
let foo;
export { foo };
```

## prints {"mode":"minify"}: code

```
let foo;export{foo};
```

## prints {"mode":"copy"}: code

```
let foo;
export {foo};

```
