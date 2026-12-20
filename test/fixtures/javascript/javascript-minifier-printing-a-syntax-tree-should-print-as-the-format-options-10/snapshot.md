## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] comment[6,10|8,10|6,8]// end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = 1;
```

## prints {"mode":"minify"}: code

```
x=1;
```

## prints {"mode":"minify","compress":{},"format":{"comments":"all"}}: code

```
x=1;// t
```

## prints {"mode":"copy"}: code

```
x = 1 // t

```
