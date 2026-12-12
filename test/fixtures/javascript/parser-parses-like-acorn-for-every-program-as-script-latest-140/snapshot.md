## tokenizes: tokens

```
name[0,1] =[2,3] num[4,8]=10 ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,8] value=10 raw="1.e1"
```

## prints {"mode":"beautify"}: code

```
x = 10;
```

## prints {"mode":"minify"}: code

```
x=10;
```

## prints {"mode":"copy"}: code

```
x = 1.e1;
```
