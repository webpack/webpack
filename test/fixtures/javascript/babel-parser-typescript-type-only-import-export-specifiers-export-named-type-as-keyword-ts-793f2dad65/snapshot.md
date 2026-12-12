## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] {[13,14] }[14,15] ;[15,16] export[17,23] {[24,25] name[26,30] name[31,33] if[34,36] }[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,10] name="type"
      init: ObjectExpression[13,15]
  body[1]: ExportNamedDeclaration[17,39]
    specifiers: ExportSpecifier[26,36]
      local: Identifier[26,30] name="type"
      exported: Identifier[34,36] name="if"
```

## prints {"mode":"beautify"}: code

```
const type = {};
export { type as if };
```

## prints {"mode":"minify"}: code

```
const type={};export{type as if};
```

## prints {"mode":"copy"}: code

```
const type = {};
export { type as if };

```
