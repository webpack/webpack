## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] {[9,10] }[10,11] /[12,13] num[14,15] }[16,17] ;[17,18] name[19,20] =[21,22] {[23,24] name[25,26] :[26,27] function[28,36] ([37,38] )[38,39] {[40,41] }[41,42] /[43,44] num[45,46] }[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,17]
        properties: Property[6,15] kind="init"
          key: Identifier[6,7] name="a"
          value: BinaryExpression[9,15] operator="/"
            left: ObjectExpression[9,11]
            right: Literal[14,15] value=2 raw="2"
  body[1]: ExpressionStatement[19,48]
    expression: AssignmentExpression[19,48] operator="="
      left: Identifier[19,20] name="x"
      right: ObjectExpression[23,48]
        properties: Property[25,46] kind="init"
          key: Identifier[25,26] name="a"
          value: BinaryExpression[28,46] operator="/"
            left: FunctionExpression[28,42]
              body: BlockStatement[40,42]
            right: Literal[45,46] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = { a: {} / 2 };
x = { a: function () {} / 2 };
```

## prints {"mode":"minify"}: code

```
x={a:{}/2};x={a:function(){}/2};
```

## prints {"mode":"copy"}: code

```
x = { a: {} / 2 }; x = { a: function () {} / 2 }
```
