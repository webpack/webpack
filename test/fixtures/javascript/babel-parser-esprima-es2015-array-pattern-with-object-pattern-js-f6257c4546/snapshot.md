## tokenizes: tokens

```
name[0,3] [[4,5] {[5,6] name[6,7] }[7,8] ][8,9] =[10,11] num[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,13]
      id: ArrayPattern[4,9]
        elements: ObjectPattern[5,8]
          properties: Property[6,7] shorthand kind="init"
            key: Identifier[6,7] name="a"
            value: Identifier[6,7] name="a"
      init: Literal[12,13] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
let [{ a }] = 0;
```

## prints {"mode":"minify"}: code

```
let[{a}]=0;
```

## prints {"mode":"copy"}: code

```
let [{a}] = 0

```
