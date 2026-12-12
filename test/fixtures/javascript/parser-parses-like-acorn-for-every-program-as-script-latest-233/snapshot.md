## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ][6,7] =[8,9] [[10,11] num[11,12] ][12,13] ,[13,14] {[15,16] name[17,18] }[19,20] =[21,22] {[23,24] name[25,26] :[26,27] num[28,29] }[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: VariableDeclaration[0,32] kind="let"
    declarations[0]: VariableDeclarator[4,13]
      id: ArrayPattern[4,7]
        elements: Identifier[5,6] name="a"
      init: ArrayExpression[10,13]
        elements: Literal[11,12] value=1 raw="1"
    declarations[1]: VariableDeclarator[15,31]
      id: ObjectPattern[15,20]
        properties: Property[17,18] shorthand kind="init"
          key: Identifier[17,18] name="b"
          value: Identifier[17,18] name="b"
      init: ObjectExpression[23,31]
        properties: Property[25,29] kind="init"
          key: Identifier[25,26] name="b"
          value: Literal[28,29] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
let [a] = [1], { b } = { b: 2 };
```

## prints {"mode":"minify"}: code

```
let[a]=[1],{b}={b:2};
```
