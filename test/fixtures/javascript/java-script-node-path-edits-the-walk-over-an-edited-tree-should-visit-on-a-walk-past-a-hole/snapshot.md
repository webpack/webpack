## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,4] ][4,5] ;[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,5]
        elements: Identifier[3,4] name="a"
  body[1]: ExpressionStatement[6,10]
    expression: CallExpression[6,9]
      callee: Identifier[6,7] name="g"
```

## prints {"mode":"beautify"}: code

```
x = [a];
g();
```

## prints {"mode":"minify"}: code

```
x=[a];g();
```

## prints {"mode":"copy"}: code

```
x=[a];g();
```

## prints {"visit":{"types":["CallExpression","Identifier"],"fields":["name"],"exit":false,"at":[{"type":"CallExpression","on":"exit","do":"insert","args":[{"Field":"elements"},[0,"late"],{"node":"ancestor:1 body:0 expression right"}]}]}}: visits

```
Identifier[0,1] name="x"
Identifier[3,4] name="a"
CallExpression[6,9] name=""
Identifier[6,7] name="g"
Identifier[4,4] name="late"
/CallExpression !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","on":"exit","do":"insert","args":[{"Field":"elements"},[0,"late"],{"node":"ancestor:1 body:0 expression right"}]}]}}: code

```
x=[a];g();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","on":"exit","do":"insert","args":[{"Field":"elements"},[0,"late"],{"node":"ancestor:1 body:0 expression right"}]}]}}: visits

```
CallExpression[6,9]
/CallExpression !insert: javascript syntax: an ArrayExpression the walk printed already can no longer be edited; edit it before its exit visitors return
```
