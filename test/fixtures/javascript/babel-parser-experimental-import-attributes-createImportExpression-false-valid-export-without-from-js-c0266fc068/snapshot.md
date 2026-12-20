## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,14|13,13]="" ;[14,15] export[17,23] {[24,25] name[26,29] }[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="const"
    declarations: VariableDeclarator[6,14]
      id: Identifier[6,9] name="foo"
      init: Literal[12,14] raw="\"\""
  body[1]: ExportNamedDeclaration[17,32]
    specifiers: ExportSpecifier[26,29]
      local: Identifier[26,29] name="foo"
      exported: Identifier[26,29] name="foo"
```

## prints {"mode":"beautify"}: code

```
const foo = "";

export { foo };
```

## prints {"mode":"minify"}: code

```
const foo="";export{foo};
```

## prints {"mode":"copy"}: code

```
const foo = "";

export { foo };

```
