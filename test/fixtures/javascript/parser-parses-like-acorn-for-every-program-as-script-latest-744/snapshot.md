## tokenizes: tokens

```
name[0,3] comment[4,8|6,8|4,6]// [[9,10] name[10,11] ][11,12] =[13,14] num[15,16] ;[16,17] name[18,21] comment[22,26|24,26|22,24]// [[27,28] name[28,29] ][29,30] =[31,32] num[33,34] ;[34,35] name[36,39] comment[40,44|42,44|40,42]// [[45,46] name[46,47] ][47,48] =[49,50] num[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[9,16]
      id: ArrayPattern[9,12]
        elements: Identifier[10,11] name="x"
      init: Literal[15,16] value=1 raw="1"
  body[1]: VariableDeclaration[18,35] kind="let"
    declarations: VariableDeclarator[27,34]
      id: ArrayPattern[27,30]
        elements: Identifier[28,29] name="y"
      init: Literal[33,34] value=1 raw="1"
  body[2]: VariableDeclaration[36,53] kind="let"
    declarations: VariableDeclarator[45,52]
      id: ArrayPattern[45,48]
        elements: Identifier[46,47] name="z"
      init: Literal[51,52] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let [x] = 1;
let [y] = 1;
let [z] = 1;
```

## prints {"mode":"minify"}: code

```
let[x]=1;let[y]=1;let[z]=1;
```

## prints {"mode":"copy"}: code

```
"let // a\r[x] = 1; let // a [y] = 1; let // a [z] = 1;"
```
