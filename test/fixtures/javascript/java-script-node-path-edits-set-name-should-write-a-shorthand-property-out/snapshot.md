## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] )[4,5] ;[5,6] ([6,7] {[7,8] name[8,9] =[9,10] num[10,11] }[11,12] =[12,13] name[13,14] )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: ObjectExpression[1,4]
      properties: Property[2,3] shorthand kind="init"
        key: Identifier[2,3] name="a"
        value: Identifier[2,3] name="a"
  body[1]: ExpressionStatement[6,16]
    expression: AssignmentExpression[7,14] operator="="
      left: ObjectPattern[7,12]
        properties: Property[8,11] shorthand kind="init"
          key: Identifier[8,9] name="b"
          value: AssignmentPattern[8,11]
            left: Identifier[8,9] name="b"
            right: Literal[10,11] value=1 raw="1"
      right: Identifier[13,14] name="c"
```

## prints {"mode":"beautify"}: code

```
({ a: a });
({ b = 1 } = c);
```

## prints {"mode":"minify"}: code

```
({a:a});({b=1}=c);
```

## prints {"mode":"copy"}: code

```
({a});({b=1}=c);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","index":1,"do":"setName","args":["e"]},{"type":"Identifier","nth":3,"do":"setName","args":["d"]}]}}: code

```
({a:e});({b:d=1}=c);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","index":1,"do":"setName","args":["e"]},{"type":"Identifier","nth":3,"do":"setName","args":["d"]}]}}: visits

```
Identifier[2,3]
Identifier[2,3] !setName
Identifier[8,9]
Identifier[8,9] !setName
Identifier[13,14]
```
