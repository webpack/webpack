## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([17,18] )[18,19] {[20,21] name[24,29] name[30,35] name[36,41] =[42,43] name[44,45] ([45,46] )[46,47] ;[47,48] }[49,50] name[51,56] function[57,65] name[66,67] ([68,69] )[69,70] {[71,72] name[75,80] name[81,86] name[87,97]="await" =[98,99] name[100,101] ([101,102] )[102,103] ;[103,104] }[105,106] name[107,112] function[113,121] name[122,123] ([124,125] )[125,126] {[127,128] name[131,136] name[137,142] name[143,144] =[145,146] name[147,148] ([148,149] )[149,150] ,[150,151] name[152,157] =[158,159] name[160,161] ([161,162] )[162,163] ;[163,164] }[165,166] name[167,172] function[173,181] name[182,183] ([184,185] )[185,186] {[187,188] for[191,194] ([195,196] name[196,201] name[202,207] name[208,213] name[214,216] [[217,218] ][218,219] )[219,220] ;[220,221] }[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: FunctionDeclaration[0,50] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[20,50]
      body: VariableDeclaration[24,48] kind="await using"
        declarations: VariableDeclarator[36,47]
          id: Identifier[36,41] name="await"
          init: CallExpression[44,47]
            callee: Identifier[44,45] name="h"
  body[1]: FunctionDeclaration[51,106] async
    id: Identifier[66,67] name="g"
    body: BlockStatement[71,106]
      body: VariableDeclaration[75,104] kind="await using"
        declarations: VariableDeclarator[87,103]
          id: Identifier[87,97] name="await"
          init: CallExpression[100,103]
            callee: Identifier[100,101] name="h"
  body[2]: FunctionDeclaration[107,166] async
    id: Identifier[122,123] name="h"
    body: BlockStatement[127,166]
      body: VariableDeclaration[131,164] kind="await using"
        declarations[0]: VariableDeclarator[143,150]
          id: Identifier[143,144] name="x"
          init: CallExpression[147,150]
            callee: Identifier[147,148] name="h"
        declarations[1]: VariableDeclarator[152,163]
          id: Identifier[152,157] name="await"
          init: CallExpression[160,163]
            callee: Identifier[160,161] name="h"
  body[3]: FunctionDeclaration[167,223] async
    id: Identifier[182,183] name="i"
    body: BlockStatement[187,223]
      body: ForOfStatement[191,221]
        left: VariableDeclaration[196,213] kind="await using"
          declarations: VariableDeclarator[208,213]
            id: Identifier[208,213] name="await"
        right: ArrayExpression[217,219]
        body: EmptyStatement[220,221]
```

## parses: errors

```
warning[36,41]:await-binding-identifier warning[36,41]:unexpected-reserved-word warning[36,41]:strict-eval-arguments-binding warning[87,97]:await-binding-identifier warning[87,97]:unexpected-reserved-word warning[87,97]:strict-eval-arguments-binding warning[152,157]:await-binding-identifier warning[152,157]:unexpected-reserved-word warning[152,157]:strict-eval-arguments-binding warning[208,213]:await-binding-identifier warning[208,213]:unexpected-reserved-word warning[208,213]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (2:14)
```
