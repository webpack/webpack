## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] :[6,7] {[7,8] }[8,9] }[9,10] =[11,12] num[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,14]
      id: ObjectPattern[4,10]
        properties: Property[5,9] kind="init"
          key: Identifier[5,6] name="a"
          value: ObjectPattern[7,9]
      init: Literal[13,14] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let { a: {} } = 0;
```

## prints {"mode":"minify"}: code

```
let{a:{}}=0;
```

## prints {"mode":"copy"}: code

```
let {a:{}} = 0

```
