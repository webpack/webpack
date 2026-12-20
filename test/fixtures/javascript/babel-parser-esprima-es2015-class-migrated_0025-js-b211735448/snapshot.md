## tokenizes: tokens

```
([0,1] class[1,6] name[7,8] extends[9,16] num[17,18] {[18,19] }[19,20] )[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ClassExpression[1,20]
      id: Identifier[7,8] name="A"
      superClass: Literal[17,18] value=0 raw="0"
      body: ClassBody[18,20]
```

## prints {"mode":"beautify"}: code

```
(class A extends(0){});
```

## prints {"mode":"copy"}: code

```
(class A extends 0{})

```
