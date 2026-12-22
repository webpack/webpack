## tokenizes: tokens

```
name[0,3] name[4,6] ;[6,7] name[7,10] name[11,13] ;[13,14] name[14,17] name[18,20] ;[20,21] name[21,24] name[25,27] ;[27,28] name[28,31] name[32,34] ;[34,35] name[35,38] name[39,41] ;[41,42] name[42,45] name[46,48] ;[48,49] name[49,52] name[53,55] ;[55,56] name[56,59] name[60,62] ;[62,63] name[63,66] name[67,69] ;[69,70] name[70,73] name[74,77] ;[77,78] function[78,86] name[87,88] ([88,89] )[89,90] {[91,92] return[93,99] name[100,103] ;[103,104] }[105,106] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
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
  body[11]: FunctionDeclaration[78,106]
    id: Identifier[87,88] name="f"
    body: BlockStatement[91,106]
      body: ReturnStatement[93,104]
        argument: Identifier[100,103] name="n10"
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
function f() {
  return n10;
}
```

## prints {"mode":"minify"}: code

```
let n0;let n1;let n2;let n3;let n4;let n5;let n6;let n7;let n8;let n9;let n10;function f(){return n10}
```

## prints {"mode":"copy"}: code

```
let n0;let n1;let n2;let n3;let n4;let n5;let n6;let n7;let n8;let n9;let n10;function f() { return n10; }
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    n0 [4,6]
    n1 [11,13]
    n2 [18,20]
    n3 [25,27]
    n4 [32,34]
    n5 [39,41]
    n6 [46,48]
    n7 [53,55]
    n8 [60,62]
    n9 [67,69]
    n10 [74,77] <- 100#2
    f [87,88]
    #2 function FunctionDeclaration@78
      arguments
```
