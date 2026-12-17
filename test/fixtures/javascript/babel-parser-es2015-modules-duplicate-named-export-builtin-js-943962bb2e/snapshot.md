## tokenizes: tokens

```
const[0,5] name[6,14] =[15,16] num[17,18] ;[18,19] export[21,27] {[28,29] name[30,38] }[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="const"
    declarations: VariableDeclarator[6,18]
      id: Identifier[6,14] name="toString"
      init: Literal[17,18] value=1 raw="1"
  body[1]: ExportNamedDeclaration[21,41]
    specifiers: ExportSpecifier[30,38]
      local: Identifier[30,38] name="toString"
      exported: Identifier[30,38] name="toString"
```

## prints {"mode":"beautify"}: code

```
const toString = 1;

export { toString };
```

## prints {"mode":"minify"}: code

```
const toString=1;export{toString};
```

## prints {"mode":"copy"}: code

```
const toString = 1;

export { toString };

```
