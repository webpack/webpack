## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] }[10,11] =[12,13] name[14,15] ;[15,16] export[17,23] {[24,25] name[26,27] }[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: ObjectPattern[6,11]
        properties: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
      init: Identifier[14,15] name="o"
  body[1]: ExportNamedDeclaration[17,30]
    specifiers: ExportSpecifier[26,27]
      local: Identifier[26,27] name="a"
      exported: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
const { a } = o;
export { a };
```

## prints {"mode":"minify"}: code

```
const{a}=o;export{a};
```

## prints {"mode":"copy"}: code

```
const { a } = o;
export { a };

```
