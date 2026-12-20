## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] {[12,13] }[13,14] regexp[15,48|16,47]=/ 2; x = a ? b : function () {} / num[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,18]
        test: Identifier[4,5] name="a"
        consequent: Identifier[8,9] name="b"
        alternate: BinaryExpression[12,18] operator="/"
          left: ObjectExpression[12,14]
          right: Literal[17,18] value=2 raw="2"
  body[1]: ExpressionStatement[20,50]
    expression: AssignmentExpression[20,50] operator="="
      left: Identifier[20,21] name="x"
      right: ConditionalExpression[24,50]
        test: Identifier[24,25] name="a"
        consequent: Identifier[28,29] name="b"
        alternate: BinaryExpression[32,50] operator="/"
          left: FunctionExpression[32,46]
            body: BlockStatement[44,46]
          right: Literal[49,50] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = a ? b : {} / 2;
x = a ? b : function () {} / 2;
```

## prints {"mode":"minify"}: code

```
x=a?b:{}/2;x=a?b:function(){}/2;
```

## prints {"mode":"copy"}: code

```
x = a ? b : {} / 2; x = a ? b : function () {} / 2
```
