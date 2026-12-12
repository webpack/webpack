## tokenizes: tokens

```
name[0,3] comment[4,11|6,9|4,6]/* name[12,13] =[14,15] num[16,17] ;[17,18] name[19,22] comment[23,27|25,27|23,25]// name[28,29] =[30,31] num[32,33] ;[33,34] name[35,38] comment[39,47|41,45|39,41]/* [[48,49] name[49,50] ][50,51] =[52,53] name[54,55] ;[55,56] name[57,60] comment[61,69|63,67|61,63]/* name[70,71] =[72,73] num[74,75] ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations: VariableDeclarator[12,17]
      id: Identifier[12,13] name="x"
      init: Literal[16,17] value=1 raw="1"
  body[1]: VariableDeclaration[19,34] kind="let"
    declarations: VariableDeclarator[28,33]
      id: Identifier[28,29] name="y"
      init: Literal[32,33] value=2 raw="2"
  body[2]: VariableDeclaration[35,56] kind="let"
    declarations: VariableDeclarator[48,55]
      id: ArrayPattern[48,51]
        elements: Identifier[49,50] name="z"
      init: Identifier[54,55] name="c"
  body[3]: VariableDeclaration[57,76] kind="let"
    declarations: VariableDeclarator[70,75]
      id: Identifier[70,71] name="w"
      init: Literal[74,75] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let x = 1;
let y = 2;
let [z] = c;
let w = 1;
```

## prints {"mode":"minify"}: code

```
let x=1;let y=2;let[z]=c;let w=1;
```

## prints {"mode":"copy"}: code

```
let /* a */ x = 1; let // a
y = 2; let /* a
 */ [z] = c; let
/* b
 */ w = 1;
```
