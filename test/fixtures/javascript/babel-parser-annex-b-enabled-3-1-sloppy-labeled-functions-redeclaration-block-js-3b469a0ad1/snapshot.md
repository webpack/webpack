## tokenizes: tokens

```
{[0,1] name[2,3] :[3,4] function[5,13] name[14,15] ([15,16] )[16,17] {[18,19] }[19,20] name[21,24] name[25,26] ;[26,27] }[28,29] {[30,31] name[32,33] :[33,34] function[35,43] name[44,45] ([45,46] )[46,47] {[48,49] }[49,50] var[51,54] name[55,56] ;[56,57] }[58,59] {[60,61] var[62,65] name[66,67] ;[67,68] name[69,70] :[70,71] function[72,80] name[81,82] ([82,83] )[83,84] {[85,86] }[86,87] }[88,89] {[90,91] name[92,95] name[96,97] ;[97,98] name[99,101] :[101,102] name[103,105] :[105,106] function[107,115] name[116,117] ([117,118] )[118,119] {[120,121] }[121,122] }[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="script"
  body[0]: BlockStatement[0,29]
    body[0]: LabeledStatement[2,20]
      label: Identifier[2,3] name="l"
      body: FunctionDeclaration[5,20]
        id: Identifier[14,15] name="f"
        body: BlockStatement[18,20]
    body[1]: VariableDeclaration[21,27] kind="let"
      declarations: VariableDeclarator[25,26]
        id: Identifier[25,26] name="f"
  body[1]: BlockStatement[30,59]
    body[0]: LabeledStatement[32,50]
      label: Identifier[32,33] name="l"
      body: FunctionDeclaration[35,50]
        id: Identifier[44,45] name="g"
        body: BlockStatement[48,50]
    body[1]: VariableDeclaration[51,57] kind="var"
      declarations: VariableDeclarator[55,56]
        id: Identifier[55,56] name="g"
  body[2]: BlockStatement[60,89]
    body[0]: VariableDeclaration[62,68] kind="var"
      declarations: VariableDeclarator[66,67]
        id: Identifier[66,67] name="h"
    body[1]: LabeledStatement[69,87]
      label: Identifier[69,70] name="l"
      body: FunctionDeclaration[72,87]
        id: Identifier[81,82] name="h"
        body: BlockStatement[85,87]
  body[3]: BlockStatement[90,124]
    body[0]: VariableDeclaration[92,98] kind="let"
      declarations: VariableDeclarator[96,97]
        id: Identifier[96,97] name="i"
    body[1]: LabeledStatement[99,122]
      label: Identifier[99,101] name="l1"
      body: LabeledStatement[103,122]
        label: Identifier[103,105] name="l2"
        body: FunctionDeclaration[107,122]
          id: Identifier[116,117] name="i"
          body: BlockStatement[120,122]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:5)
```
