## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,15] ;[15,16] export[17,23] {[24,25] name[26,31] }[32,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,11] name="local"
      init: Literal[14,15] value=1 raw="1"
  body[1]: ExportNamedDeclaration[17,34]
    specifiers: ExportSpecifier[26,31]
      local: Identifier[26,31] name="local"
      exported: Identifier[26,31] name="local"
```

## prints {"mode":"beautify"}: code

```
const local = 1;
export { local };
```

## prints {"mode":"minify"}: code

```
const local=1;export{local};
```

## prints {"mode":"copy"}: code

```
const local = 1; export { local };
```
