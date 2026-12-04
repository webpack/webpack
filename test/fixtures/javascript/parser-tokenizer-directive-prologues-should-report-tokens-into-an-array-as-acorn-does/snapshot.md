## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="a"
      right: Literal[4,5] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a=1;
```
