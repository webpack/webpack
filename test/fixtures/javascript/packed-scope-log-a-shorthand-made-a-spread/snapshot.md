## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] default[20,27] {[28,29] name[30,31] }[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="x"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[13,34]
    declaration: ObjectExpression[28,33]
      properties: Property[30,31] shorthand kind="init"
        key: Identifier[30,31] name="x"
        value: Identifier[30,31] name="x"
```

## prints {"mode":"beautify"}: code

```
const x = 1;
export default { x: x };
```

## prints {"mode":"minify"}: code

```
const x=1;export default{x:x};
```

## prints {"mode":"copy"}: code

```
const x = 1;
export default { x };

```
