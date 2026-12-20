## tokenizes: tokens

```
{[0,1] name[4,9] name[10,15] =[16,17] name[18,19] ([19,20] )[20,21] ;[21,22] }[23,24] {[25,26] name[29,34] name[35,45]="await" =[46,47] name[48,49] ([49,50] )[50,51] ;[51,52] }[53,54] {[55,56] name[59,64] name[65,66] =[67,68] name[69,70] ([70,71] )[71,72] ,[72,73] name[74,79] =[80,81] name[82,83] ([83,84] )[84,85] ;[85,86] }[87,88] {[89,90] for[93,96] ([97,98] name[98,103] name[104,109] name[110,112] [[113,114] ][114,115] )[115,116] ;[116,117] }[118,119] end=120
```

## parses: tree

```
Program[0,120] sourceType="script"
  body[0]: BlockStatement[0,24]
    body: VariableDeclaration[4,22] kind="using"
      declarations: VariableDeclarator[10,21]
        id: Identifier[10,15] name="await"
        init: CallExpression[18,21]
          callee: Identifier[18,19] name="h"
  body[1]: BlockStatement[25,54]
    body: VariableDeclaration[29,52] kind="using"
      declarations: VariableDeclarator[35,51]
        id: Identifier[35,45] name="await"
        init: CallExpression[48,51]
          callee: Identifier[48,49] name="h"
  body[2]: BlockStatement[55,88]
    body: VariableDeclaration[59,86] kind="using"
      declarations[0]: VariableDeclarator[65,72]
        id: Identifier[65,66] name="x"
        init: CallExpression[69,72]
          callee: Identifier[69,70] name="h"
      declarations[1]: VariableDeclarator[74,85]
        id: Identifier[74,79] name="await"
        init: CallExpression[82,85]
          callee: Identifier[82,83] name="h"
  body[3]: BlockStatement[89,119]
    body: ForOfStatement[93,117]
      left: VariableDeclaration[98,109] kind="using"
        declarations: VariableDeclarator[104,109]
          id: Identifier[104,109] name="await"
      right: ArrayExpression[113,115]
      body: EmptyStatement[116,117]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (2:8)
```
