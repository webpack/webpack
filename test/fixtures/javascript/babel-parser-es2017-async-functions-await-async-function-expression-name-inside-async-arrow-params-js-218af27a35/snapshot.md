## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] name[11,16] function[17,25] name[26,31] ([31,32] )[32,33] {[34,35] }[35,36] )[36,37] =>[38,40] {[41,42] }[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,44]
    expression: ArrowFunctionExpression[0,43] async
      params: AssignmentPattern[7,36]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,36] async
          id: Identifier[26,31] name="await"
          body: BlockStatement[34,36]
      body: BlockStatement[41,43]
```

## parses: errors

```
warning[26,31]:await-binding-identifier warning[26,31]:unexpected-reserved-word warning[26,31]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'await' as identifier inside an async function (1:26)
```
