## tokenizes: tokens

```
num[0,1] ?[2,3] name[4,5] :[6,7] {[8,9] name[10,11] :[12,13] num[14,15] }[16,17] error[18,20]:unterminated-reg-exp end=18
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: ConditionalExpression[0,19]
      test: Literal[0,1] value=0 raw="0"
      consequent: Identifier[4,5] name="a"
      alternate: BinaryExpression[8,19] operator="/"
        left: ObjectExpression[8,17]
          properties: Property[10,15] kind="init"
            key: Identifier[10,11] name="b"
            value: Literal[14,15] value=1 raw="1"
        right: Literal[18,19] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
0 ? a : { b: 1 } / 2;
```

## prints {"mode":"minify"}: code

```
0?a:{b:1}/2;
```

## prints {"mode":"copy"}: code

```
0 ? a : { b : 1 }/2;

```
