## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] ([16,17] {[17,18] name[21,22] :[22,23] ([24,25] name[25,26] )[26,27] =>[28,30] name[31,32] in[33,35] name[36,37] }[38,39] )[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: VariableDeclaration[0,40] kind="const"
    declarations: VariableDeclarator[6,40]
      id: Identifier[6,7] name="t"
      init: ArrowFunctionExpression[10,40] expression
        body: ObjectExpression[17,39]
          properties: Property[21,37] kind="init"
            key: Identifier[21,22] name="v"
            value: ArrowFunctionExpression[24,37] expression
              params: Identifier[25,26] name="v"
              body: BinaryExpression[31,37] operator="in"
                left: Identifier[31,32] name="v"
                right: Identifier[36,37] name="z"
```

## prints {"mode":"beautify"}: code

```
const t = () => (
  {
    v: (v) => v in z,
  }
);
```

## prints {"mode":"minify"}: code

```
const t=()=>({v:v=>v in z});
```

## prints {"mode":"copy"}: code

```
const t = () => ({
  v: (v) => v in z
})

```
