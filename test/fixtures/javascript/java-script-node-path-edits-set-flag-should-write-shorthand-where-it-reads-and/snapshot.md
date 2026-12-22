## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] )[4,5] ;[5,6] ([6,7] {[7,8] name[8,9] :[9,10] name[10,11] =[11,12] num[12,13] }[13,14] =[14,15] name[15,16] )[16,17] ;[17,18] name[18,19] .[19,20] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: ObjectExpression[1,4]
      properties: Property[2,3] shorthand kind="init"
        key: Identifier[2,3] name="a"
        value: Identifier[2,3] name="a"
  body[1]: ExpressionStatement[6,18]
    expression: AssignmentExpression[7,16] operator="="
      left: ObjectPattern[7,14]
        properties: Property[8,13] kind="init"
          key: Identifier[8,9] name="b"
          value: AssignmentPattern[10,13]
            left: Identifier[10,11] name="b"
            right: Literal[12,13] value=1 raw="1"
      right: Identifier[15,16] name="c"
  body[2]: ExpressionStatement[18,22]
    expression: MemberExpression[18,21]
      object: Identifier[18,19] name="x"
      property: Identifier[20,21] name="y"
```

## prints {"mode":"beautify"}: code

```
({ a: a });
({ b = 1 } = c);
x.y;
```

## prints {"mode":"minify"}: code

```
({a:a});({b=1}=c);x.y;
```

## prints {"mode":"copy"}: code

```
({a});({b:b=1}=c);x.y;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property","MemberExpression"],"exit":false,"at":[{"type":"Property","source":"a","do":"setFlag","args":[{"Flag":"shorthand"},false]},{"type":"Property","source":"b:b=1","do":"setFlag","args":[{"Flag":"shorthand"},true]},{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},false]}]}}: code

```
({a});({b=1}=c);x.y;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Property","MemberExpression"],"exit":false,"at":[{"type":"Property","source":"a","do":"setFlag","args":[{"Flag":"shorthand"},false]},{"type":"Property","source":"b:b=1","do":"setFlag","args":[{"Flag":"shorthand"},true]},{"type":"MemberExpression","do":"setFlag","args":[{"Flag":"computed"},false]}]}}: visits

```
Property[2,3] !setFlag
Property[8,13] !setFlag
MemberExpression[18,21] !setFlag
```
