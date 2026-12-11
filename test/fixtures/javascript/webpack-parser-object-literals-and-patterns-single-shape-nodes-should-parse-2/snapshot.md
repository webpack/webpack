## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ,[4,5] name[6,7] =[8,9] num[10,11] ,[11,12] ...[13,16] name[16,17] }[18,19] =[20,21] name[22,23] )[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: AssignmentExpression[1,23] operator="="
      left: ObjectPattern[1,19]
        properties[0]: Property[3,4] shorthand kind="init"
          key: Identifier[3,4] name="a"
          value: Identifier[3,4] name="a"
        properties[1]: Property[6,11] shorthand kind="init"
          key: Identifier[6,7] name="b"
          value: AssignmentPattern[6,11]
            left: Identifier[6,7] name="b"
            right: Literal[10,11] value=1 raw="1"
        properties[2]: RestElement[13,17]
          argument: Identifier[16,17] name="r"
      right: Identifier[22,23] name="o"
```

## prints {"mode":"beautify"}: code

```
({ a, b = 1, ...r } = o);
```

## prints {"mode":"minify"}: code

```
({a,b=1,...r}=o);
```
