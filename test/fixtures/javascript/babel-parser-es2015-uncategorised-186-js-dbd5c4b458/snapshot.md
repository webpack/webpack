## tokenizes: tokens

```
[[0,1] {[1,2] name[3,4] ,[4,5] name[6,7] }[8,9] ,[9,10] ...[11,14] name[14,15] ][15,16] =[17,18] name[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[0,20] operator="="
      left: ArrayPattern[0,16]
        elements[0]: ObjectPattern[1,9]
          properties[0]: Property[3,4] shorthand kind="init"
            key: Identifier[3,4] name="a"
            value: Identifier[3,4] name="a"
          properties[1]: Property[6,7] shorthand kind="init"
            key: Identifier[6,7] name="b"
            value: Identifier[6,7] name="b"
        elements[1]: RestElement[11,15]
          argument: Identifier[14,15] name="c"
      right: Identifier[19,20] name="d"
```

## prints {"mode":"beautify"}: code

```
[{ a, b }, ...c] = d;
```

## prints {"mode":"minify"}: code

```
[{a,b},...c]=d;
```

## prints {"mode":"copy"}: code

```
[{ a, b }, ...c] = d
```
