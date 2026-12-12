## tokenizes: tokens

```
name[0,3] [[4,5] name[5,6] ][6,7] =[8,9] num[10,11] ;[11,12] name[13,16] comment[17,24|19,22|17,19]/* [[25,26] name[26,27] ][27,28] =[29,30] num[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: ArrayPattern[4,7]
        elements: Identifier[5,6] name="x"
      init: Literal[10,11] value=1 raw="1"
  body[1]: VariableDeclaration[13,33] kind="let"
    declarations: VariableDeclarator[25,32]
      id: ArrayPattern[25,28]
        elements: Identifier[26,27] name="y"
      init: Literal[31,32] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let [x] = 1;
let [y] = 1;
```

## prints {"mode":"minify"}: code

```
let[x]=1;let[y]=1;
```

## prints {"mode":"copy"}: code

```
let [x] = 1; let　/* a */ [y] = 1;
```
