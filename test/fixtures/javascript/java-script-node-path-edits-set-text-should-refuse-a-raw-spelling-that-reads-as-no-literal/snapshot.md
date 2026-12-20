## tokenizes: tokens

```
name[0,1] =[1,2] num[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: AssignmentExpression[0,3] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[2,3] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = 1;
```

## prints {"mode":"minify"}: code

```
x=1;
```

## prints {"mode":"copy"}: code

```
x=1;
```
