## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] )[4,5] =[6,7] num[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[2,3] name="a"
      right: Literal[8,9] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a = 1;
```

## prints {"mode":"minify"}: code

```
a=1;
```

## prints {"mode":"copy"}: code

```
((a)) = 1;
```
