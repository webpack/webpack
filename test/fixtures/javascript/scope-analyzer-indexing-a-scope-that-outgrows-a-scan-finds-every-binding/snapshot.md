## tokenizes: tokens

```
name[0,3] name[4,6] ;[6,7] name[7,10] name[11,13] ;[13,14] name[14,17] name[18,20] ;[20,21] name[21,24] name[25,27] ;[27,28] name[28,31] name[32,34] ;[34,35] name[35,38] name[39,41] ;[41,42] name[42,45] name[46,48] ;[48,49] name[49,52] name[53,55] ;[55,56] name[56,59] name[60,62] ;[62,63] name[63,66] name[67,69] ;[69,70] name[70,73] name[74,77] ;[77,78] name[78,80] ;[80,81] name[81,83] ;[83,84] name[84,86] ;[86,87] name[87,89] ;[89,90] name[90,92] ;[92,93] name[93,95] ;[95,96] name[96,98] ;[98,99] name[99,101] ;[101,102] name[102,104] ;[104,105] name[105,107] ;[107,108] name[108,111] ;[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: VariableDeclaration[0,7] kind="let"
    declarations: VariableDeclarator[4,6]
      id: Identifier[4,6] name="n0"
  body[1]: VariableDeclaration[7,14] kind="let"
    declarations: VariableDeclarator[11,13]
      id: Identifier[11,13] name="n1"
  body[2]: VariableDeclaration[14,21] kind="let"
    declarations: VariableDeclarator[18,20]
      id: Identifier[18,20] name="n2"
  body[3]: VariableDeclaration[21,28] kind="let"
    declarations: VariableDeclarator[25,27]
      id: Identifier[25,27] name="n3"
  body[4]: VariableDeclaration[28,35] kind="let"
    declarations: VariableDeclarator[32,34]
      id: Identifier[32,34] name="n4"
  body[5]: VariableDeclaration[35,42] kind="let"
    declarations: VariableDeclarator[39,41]
      id: Identifier[39,41] name="n5"
  body[6]: VariableDeclaration[42,49] kind="let"
    declarations: VariableDeclarator[46,48]
      id: Identifier[46,48] name="n6"
  body[7]: VariableDeclaration[49,56] kind="let"
    declarations: VariableDeclarator[53,55]
      id: Identifier[53,55] name="n7"
  body[8]: VariableDeclaration[56,63] kind="let"
    declarations: VariableDeclarator[60,62]
      id: Identifier[60,62] name="n8"
  body[9]: VariableDeclaration[63,70] kind="let"
    declarations: VariableDeclarator[67,69]
      id: Identifier[67,69] name="n9"
  body[10]: VariableDeclaration[70,78] kind="let"
    declarations: VariableDeclarator[74,77]
      id: Identifier[74,77] name="n10"
  body[11]: ExpressionStatement[78,81]
    expression: Identifier[78,80] name="n0"
  body[12]: ExpressionStatement[81,84]
    expression: Identifier[81,83] name="n1"
  body[13]: ExpressionStatement[84,87]
    expression: Identifier[84,86] name="n2"
  body[14]: ExpressionStatement[87,90]
    expression: Identifier[87,89] name="n3"
  body[15]: ExpressionStatement[90,93]
    expression: Identifier[90,92] name="n4"
  body[16]: ExpressionStatement[93,96]
    expression: Identifier[93,95] name="n5"
  body[17]: ExpressionStatement[96,99]
    expression: Identifier[96,98] name="n6"
  body[18]: ExpressionStatement[99,102]
    expression: Identifier[99,101] name="n7"
  body[19]: ExpressionStatement[102,105]
    expression: Identifier[102,104] name="n8"
  body[20]: ExpressionStatement[105,108]
    expression: Identifier[105,107] name="n9"
  body[21]: ExpressionStatement[108,112]
    expression: Identifier[108,111] name="n10"
```

## prints {"mode":"beautify"}: code

```
let n0;
let n1;
let n2;
let n3;
let n4;
let n5;
let n6;
let n7;
let n8;
let n9;
let n10;
n0;
n1;
n2;
n3;
n4;
n5;
n6;
n7;
n8;
n9;
n10;
```

## prints {"mode":"minify"}: code

```
let n0;let n1;let n2;let n3;let n4;let n5;let n6;let n7;let n8;let n9;let n10;n0;n1;n2;n3;n4;n5;n6;n7;n8;n9;n10;
```

## prints {"mode":"copy"}: code

```
let n0;let n1;let n2;let n3;let n4;let n5;let n6;let n7;let n8;let n9;let n10;n0;n1;n2;n3;n4;n5;n6;n7;n8;n9;n10;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    n0 [4,6] <- 78#1
    n1 [11,13] <- 81#1
    n2 [18,20] <- 84#1
    n3 [25,27] <- 87#1
    n4 [32,34] <- 90#1
    n5 [39,41] <- 93#1
    n6 [46,48] <- 96#1
    n7 [53,55] <- 99#1
    n8 [60,62] <- 102#1
    n9 [67,69] <- 105#1
    n10 [74,77] <- 108#1
```
