## tokenizes: tokens

```
{[0,1] name[4,9] name[10,13] =[14,15] name[16,17] ([17,18] )[18,19] ;[19,20] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: BlockStatement[0,22]
    body: VariableDeclaration[4,20] kind="using"
      declarations: VariableDeclarator[10,19]
        id: Identifier[10,13] name="let"
        init: CallExpression[16,19]
          callee: Identifier[16,17] name="h"
```

## parses: errors

```
warning[10,13]:unexpected-reserved-word warning[10,13]:strict-eval-arguments-binding warning[10,13]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (2:8)
```
