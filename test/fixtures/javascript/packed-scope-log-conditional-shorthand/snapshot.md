## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,13] ;[13,14] export[15,21] const[22,27] name[28,29] =[30,31] name[32,33] ?[34,35] {[36,37] name[38,41] }[42,43] :[44,45] {[46,47] }[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,9] name="val"
      init: Literal[12,13] value=1 raw="1"
  body[1]: ExportNamedDeclaration[15,49]
    declaration: VariableDeclaration[22,49] kind="const"
      declarations: VariableDeclarator[28,48]
        id: Identifier[28,29] name="p"
        init: ConditionalExpression[32,48]
          test: Identifier[32,33] name="c"
          consequent: ObjectExpression[36,43]
            properties: Property[38,41] shorthand kind="init"
              key: Identifier[38,41] name="val"
              value: Identifier[38,41] name="val"
          alternate: ObjectExpression[46,48]
```

## prints {"mode":"beautify"}: code

```
const val = 1;
export const p = c ? { val: val } : {};
```

## prints {"mode":"minify"}: code

```
const val=1;export const p=c?{val:val}:{};
```

## prints {"mode":"copy"}: code

```
const val = 1;
export const p = c ? { val } : {};

```
