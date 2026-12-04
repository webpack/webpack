## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] name[14,17] )[17,18] {[19,20] name[23,26] name[27,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: TryStatement[0,33]
    block: BlockStatement[4,6]
    handler: CatchClause[7,33]
      param: Identifier[14,17] name="err"
      body: BlockStatement[19,33]
        body: VariableDeclaration[23,31] kind="let"
          declarations: VariableDeclarator[27,30]
            id: Identifier[27,30] name="let"
```

## parses: errors

```
warning[27,30]:unexpected-reserved-word warning[27,30]:strict-eval-arguments-binding warning[27,30]:let-in-lexical-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (2:6)
```
