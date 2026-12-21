## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] {[20,21] name[21,22] name[23,25] name[26,27] }[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="v"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportNamedDeclaration[13,29]
    specifiers: ExportSpecifier[21,27]
      local: Identifier[21,22] name="v"
      exported: Identifier[26,27] name="x"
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
const v = 1; export {v as x};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    v [6,7] <- 6#1 21#1
```
