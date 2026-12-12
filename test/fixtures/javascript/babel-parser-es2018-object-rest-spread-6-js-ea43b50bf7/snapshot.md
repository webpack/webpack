## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ,[3,4] ...[5,8] name[8,9] ,[9,10] name[11,12] ,[12,13] ...[14,17] name[17,18] ,[18,19] name[20,21] ,[21,22] }[23,24] )[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ObjectExpression[1,24]
      properties[0]: Property[2,3] shorthand kind="init"
        key: Identifier[2,3] name="x"
        value: Identifier[2,3] name="x"
      properties[1]: SpreadElement[5,9]
        argument: Identifier[8,9] name="y"
      properties[2]: Property[11,12] shorthand kind="init"
        key: Identifier[11,12] name="a"
        value: Identifier[11,12] name="a"
      properties[3]: SpreadElement[14,18]
        argument: Identifier[17,18] name="b"
      properties[4]: Property[20,21] shorthand kind="init"
        key: Identifier[20,21] name="c"
        value: Identifier[20,21] name="c"
```

## prints {"mode":"beautify"}: code

```
({ x: x, ...y, a: a, ...b, c: c });
```

## prints {"mode":"minify"}: code

```
({x:x,...y,a:a,...b,c:c});
```

## prints {"mode":"copy"}: code

```
({x, ...y, a, ...b, c, })

```
