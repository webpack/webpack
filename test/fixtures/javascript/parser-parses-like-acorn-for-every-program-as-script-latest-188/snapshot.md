## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: AwaitExpression[4,11]
        argument: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = await 1;
```

## prints {"mode":"minify"}: code

```
x=await 1;
```

## parses {"options":{"sourceType":"script"}}: tree

```
Program[0,12] sourceType="script"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,9] name="await"
  body[1]: ExpressionStatement[10,12]
    expression: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"copy"}: code

```
x = await
1;
```
