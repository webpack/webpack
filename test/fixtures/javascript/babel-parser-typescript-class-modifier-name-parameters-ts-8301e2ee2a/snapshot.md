## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,25] ([25,26] name[26,33] ,[33,34] name[35,41] ,[41,42] name[43,49] )[49,50] {[51,52] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: ClassDeclaration[0,58]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,58]
      body: MethodDefinition[14,56] kind="constructor"
        key: Identifier[14,25] name="constructor"
        value: FunctionExpression[25,56]
          params[0]: Identifier[26,33] name="private"
          params[1]: Identifier[35,41] name="public"
          params[2]: Identifier[43,49] name="static"
          body: BlockStatement[51,56]
```

## parses: errors

```
warning[26,33]:unexpected-reserved-word warning[35,41]:unexpected-reserved-word warning[43,49]:unexpected-reserved-word warning[26,33]:strict-eval-arguments-binding warning[35,41]:strict-eval-arguments-binding warning[43,49]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'private' is reserved (2:14)
```
