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

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["AssignmentExpression","Identifier"],"fields":["name"],"exit":false,"at":[{"type":"AssignmentExpression","do":"replaceWith","args":[{"node":"ancestor:1 body:1 expression elements:0"},{"node":"left"}]}]}}: code

```
z=y;[];
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["AssignmentExpression","Identifier"],"fields":["name"],"exit":false,"at":[{"type":"AssignmentExpression","do":"replaceWith","args":[{"node":"ancestor:1 body:1 expression elements:0"},{"node":"left"}]}]}}: visits

```
AssignmentExpression[0,5] name="" !replaceWith
Identifier[8,9] name="z"
Identifier[4,5] name="y"
```
