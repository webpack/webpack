## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,8] .[8,9] name[9,10] )[10,11] =[12,13] ([14,15] name[15,16] .[16,17] name[17,18] )[18,19] }[20,21] =[22,23] {[24,25] }[25,26] )[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: AssignmentExpression[1,26] operator="="
      left: ObjectPattern[1,21]
        properties: Property[3,19] kind="init"
          key: Identifier[3,4] name="a"
          value: AssignmentPattern[6,19]
            left: MemberExpression[7,10]
              object: Identifier[7,8] name="a"
              property: Identifier[9,10] name="b"
            right: MemberExpression[15,18]
              object: Identifier[15,16] name="c"
              property: Identifier[17,18] name="d"
      right: ObjectExpression[24,26]
```

## prints {"mode":"beautify"}: code

```
({ a: a.b = c.d } = {});
```

## prints {"mode":"minify"}: code

```
({a:a.b=c.d}={});
```

## prints {"mode":"copy"}: code

```
({ a: (a.b) = (c.d) } = {});

```
