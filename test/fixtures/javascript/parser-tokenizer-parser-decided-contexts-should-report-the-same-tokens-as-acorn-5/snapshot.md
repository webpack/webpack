## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] {[12,13] }[13,14] error[16,18]:unterminated-reg-exp end=16
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,18]
        test: Identifier[4,5] name="a"
        consequent: Identifier[8,9] name="b"
        alternate: BinaryExpression[12,18] operator="/"
          left: ObjectExpression[12,14]
          right: Literal[17,18] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = a ? b : {} / 2;
```

## prints {"mode":"minify"}: code

```
x=a?b:{}/2;
```

## prints {"mode":"copy"}: code

```
x = a ? b : {} / 2
```
