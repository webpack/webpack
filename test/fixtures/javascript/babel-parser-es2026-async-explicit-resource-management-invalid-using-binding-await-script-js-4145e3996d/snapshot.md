## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,40] =[41,42] name[43,44] ([44,45] )[45,46] ;[46,47] }[48,49] name[50,55] function[56,64] name[65,66] ([66,67] )[67,68] {[69,70] name[73,78] name[79,84] name[85,95]="await" =[96,97] name[98,99] ([99,100] )[100,101] ;[101,102] }[103,104] name[105,110] function[111,119] name[120,121] ([121,122] )[122,123] {[124,125] name[128,133] name[134,139] name[140,141] =[142,143] name[144,145] ([145,146] )[146,147] ,[147,148] name[149,154] =[155,156] name[157,158] ([158,159] )[159,160] ;[160,161] }[162,163] name[164,169] function[170,178] name[179,180] ([180,181] )[181,182] {[183,184] for[187,190] ([191,192] name[192,197] name[198,203] name[204,209] name[210,212] [[213,214] ][214,215] )[215,216] ;[216,217] }[218,219] end=220
```

## parses: tree

```
Program[0,220] sourceType="module"
  body[0]: FunctionDeclaration[0,49] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,49]
      body: VariableDeclaration[23,47] kind="await using"
        declarations: VariableDeclarator[35,46]
          id: Identifier[35,40] name="await"
          init: CallExpression[43,46]
            callee: Identifier[43,44] name="h"
  body[1]: FunctionDeclaration[50,104] async
    id: Identifier[65,66] name="f"
    body: BlockStatement[69,104]
      body: VariableDeclaration[73,102] kind="await using"
        declarations: VariableDeclarator[85,101]
          id: Identifier[85,95] name="await"
          init: CallExpression[98,101]
            callee: Identifier[98,99] name="h"
  body[2]: FunctionDeclaration[105,163] async
    id: Identifier[120,121] name="f"
    body: BlockStatement[124,163]
      body: VariableDeclaration[128,161] kind="await using"
        declarations[0]: VariableDeclarator[140,147]
          id: Identifier[140,141] name="x"
          init: CallExpression[144,147]
            callee: Identifier[144,145] name="h"
        declarations[1]: VariableDeclarator[149,160]
          id: Identifier[149,154] name="await"
          init: CallExpression[157,160]
            callee: Identifier[157,158] name="h"
  body[3]: FunctionDeclaration[164,219] async
    id: Identifier[179,180] name="f"
    body: BlockStatement[183,219]
      body: ForOfStatement[187,217]
        left: VariableDeclaration[192,209] kind="await using"
          declarations: VariableDeclarator[204,209]
            id: Identifier[204,209] name="await"
        right: ArrayExpression[213,215]
        body: EmptyStatement[216,217]
```

## parses: errors

```
warning[35,40]:await-binding-identifier warning[35,40]:unexpected-reserved-word warning[35,40]:strict-eval-arguments-binding warning[65,66]:var-redeclaration warning[85,95]:await-binding-identifier warning[85,95]:unexpected-reserved-word warning[85,95]:strict-eval-arguments-binding warning[120,121]:var-redeclaration warning[149,154]:await-binding-identifier warning[149,154]:unexpected-reserved-word warning[149,154]:strict-eval-arguments-binding warning[179,180]:var-redeclaration warning[204,209]:await-binding-identifier warning[204,209]:unexpected-reserved-word warning[204,209]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (2:14)
```
