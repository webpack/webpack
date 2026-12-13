## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ;[11,12] export[13,19] default[20,27] name[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="f"
      init: Identifier[10,11] name="o"
  body[1]: ExportDefaultDeclaration[13,30]
    declaration: Identifier[28,29] name="f"
```

## prints {"mode":"beautify"}: code

```
const f = o;
export default f;
```

## prints {"mode":"minify"}: code

```
const f=o;export default f;
```

## prints {"mode":"copy"}: code

```
const f = o;
export default f;

```
