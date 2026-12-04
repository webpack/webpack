## tokenizes: tokens

```
name[0,3] {[4,5] name[6,9] }[10,11] =[12,13] {[14,15] }[15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: VariableDeclaration[0,17] kind="let"
    declarations: VariableDeclarator[4,16]
      id: ObjectPattern[4,11]
        properties: Property[6,9] shorthand kind="init"
          key: Identifier[6,9] name="let"
          value: Identifier[6,9] name="let"
      init: ObjectExpression[14,16]
```

## parses: errors

```
warning[6,9]:unexpected-reserved-word warning[6,9]:strict-eval-arguments-binding warning[6,9]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:6)
```
