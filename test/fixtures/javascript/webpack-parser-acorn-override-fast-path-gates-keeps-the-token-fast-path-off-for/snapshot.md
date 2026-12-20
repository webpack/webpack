## tokenizes: tokens

```
name[0,1] +/-[2,3] {[4,5] name[6,7] :[7,8] num[9,10] }[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: BinaryExpression[0,12] operator="+"
      left: Identifier[0,1] name="a"
      right: ObjectExpression[4,12]
        properties: Property[6,10] kind="init"
          key: Identifier[6,7] name="b"
          value: Literal[9,10] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a + { b: 1 };
```

## prints {"mode":"minify"}: code

```
a+{b:1};
```
