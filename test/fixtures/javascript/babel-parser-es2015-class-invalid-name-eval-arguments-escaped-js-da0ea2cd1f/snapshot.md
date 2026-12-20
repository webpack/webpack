## tokenizes: tokens

```
class[0,5] name[6,15]="eval" {[16,17] }[17,18] ([19,20] class[20,25] name[26,40]="arguments" {[41,42] }[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ClassDeclaration[0,18]
    id: Identifier[6,15] name="eval"
    body: ClassBody[16,18]
  body[1]: ExpressionStatement[19,45]
    expression: ClassExpression[20,43]
      id: Identifier[26,40] name="arguments"
      body: ClassBody[41,43]
```

## parses: errors

```
warning[6,15]:strict-eval-arguments-binding warning[26,40]:strict-eval-arguments-binding
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:6)
```
