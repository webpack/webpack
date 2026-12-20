## tokenizes: tokens

```
[[0,1] {[1,2] name[2,3] =[3,4] name[4,5] }[5,6] =[6,7] num[7,8] ][8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ArrayExpression[0,9]
      elements: AssignmentExpression[1,8] operator="="
        left: ObjectPattern[1,6]
          properties: Property[2,5] shorthand kind="init"
            key: Identifier[2,3] name="a"
            value: AssignmentPattern[2,5]
              left: Identifier[2,3] name="a"
              right: Identifier[4,5] name="b"
        right: Literal[7,8] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[({ a = b } = 0)];
```

## prints {"mode":"minify"}: code

```
[({a=b}=0)];
```

## prints {"mode":"copy"}: code

```
[{a=b}=0]

```
