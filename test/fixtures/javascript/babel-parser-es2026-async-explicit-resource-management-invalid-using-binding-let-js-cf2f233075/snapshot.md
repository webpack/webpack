## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,38] =[39,40] name[41,42] ([42,43] )[43,44] ;[44,45] }[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: FunctionDeclaration[0,47] async
    id: Identifier[15,16] name="f"
    body: BlockStatement[19,47]
      body: VariableDeclaration[23,45] kind="await using"
        declarations: VariableDeclarator[35,44]
          id: Identifier[35,38] name="let"
          init: CallExpression[41,44]
            callee: Identifier[41,42] name="h"
```

## parses: errors

```
warning[35,38]:unexpected-reserved-word warning[35,38]:strict-eval-arguments-binding warning[35,38]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (2:14)
```
