## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ;[5,6] [[7,8] name[8,9] ][9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Identifier[4,5] name="y"
  body[1]: ExpressionStatement[7,11]
    expression: ArrayExpression[7,10]
      elements: Identifier[8,9] name="z"
```

## prints {"mode":"beautify"}: code

```
x = y;
[z];
```

## prints {"mode":"minify"}: code

```
x=y;[z];
```

## prints {"mode":"copy"}: code

```
x = y; [z];
```
