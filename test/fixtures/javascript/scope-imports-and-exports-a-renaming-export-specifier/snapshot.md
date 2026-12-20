## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] {[20,21] name[22,23] name[24,26] name[27,28] }[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="v"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportNamedDeclaration[13,31]
    specifiers: ExportSpecifier[22,28]
      local: Identifier[22,23] name="v"
      exported: Identifier[27,28] name="x"
```

## prints {"mode":"beautify"}: code

```
const v = 1;
export { v as x };
```

## prints {"mode":"minify"}: code

```
const v=1;export{v as x};
```

## prints {"mode":"copy"}: code

```
const v = 1; export { v as x };
```
