## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] )[5,6] =>[7,9] new[10,13] .[13,14] name[14,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: ArrowFunctionExpression[4,20] expression
        body: MetaProperty[10,20]
          meta: Identifier[10,13] name="new"
          property: Identifier[14,20] name="target"
```

## parses: errors

```
warning[10,13]:unexpected-new-target
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:10)
```
