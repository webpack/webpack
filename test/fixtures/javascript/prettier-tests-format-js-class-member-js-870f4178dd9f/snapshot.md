## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] }[8,9] )[9,10] [[10,11] num[11,12] ][12,13] ;[13,14] ([15,16] class[16,21] {[22,23] }[23,24] )[24,25] .[25,26] name[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: MemberExpression[0,13] computed
      object: ClassExpression[1,9]
        body: ClassBody[7,9]
      property: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[15,28]
    expression: MemberExpression[15,27]
      object: ClassExpression[16,24]
        body: ClassBody[22,24]
      property: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
(class {})[1];
(class {}).a;
```

## prints {"mode":"minify"}: code

```
(class{})[1];(class{}).a;
```

## prints {"mode":"copy"}: code

```
(class {})[1];
(class {}).a;

```
