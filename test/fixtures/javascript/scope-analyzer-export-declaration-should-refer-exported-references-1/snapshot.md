## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] {[20,21] name[21,22] }[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="x"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportNamedDeclaration[13,24]
    specifiers: ExportSpecifier[21,22]
      local: Identifier[21,22] name="x"
      exported: Identifier[21,22] name="x"
```

## prints {"mode":"beautify"}: code

```
const x = 1;
export { x };
```

## prints {"mode":"minify"}: code

```
const x=1;export{x};
```

## prints {"mode":"copy"}: code

```
const x = 1; export {x};
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    x [6,7] <- 6#1 21#1
```
