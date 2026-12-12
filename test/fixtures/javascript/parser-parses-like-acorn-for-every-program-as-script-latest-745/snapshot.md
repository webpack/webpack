## tokenizes: tokens

```
name[0,3] comment[4,11|6,9|4,6]/* [[12,13] name[13,14] ][14,15] =[16,17] num[18,19] ;[19,20] name[21,24] comment[25,32|27,30|25,27]/* [[33,34] name[34,35] ][35,36] =[37,38] num[39,40] ;[40,41] name[42,45] comment[46,53|48,51|46,48]/* [[54,55] name[55,56] ][56,57] =[58,59] num[60,61] ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="let"
    declarations: VariableDeclarator[12,19]
      id: ArrayPattern[12,15]
        elements: Identifier[13,14] name="x"
      init: Literal[18,19] value=1 raw="1"
  body[1]: VariableDeclaration[21,41] kind="let"
    declarations: VariableDeclarator[33,40]
      id: ArrayPattern[33,36]
        elements: Identifier[34,35] name="y"
      init: Literal[39,40] value=1 raw="1"
  body[2]: VariableDeclaration[42,62] kind="let"
    declarations: VariableDeclarator[54,61]
      id: ArrayPattern[54,57]
        elements: Identifier[55,56] name="z"
      init: Literal[60,61] value=1 raw="1"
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
"let /* \r */ [x] = 1; let /*   */ [y] = 1; let /*   */ [z] = 1;"
```
