## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] name[7,8] .[8,9] name[9,10] )[10,11] }[12,13] =[14,15] {[16,17] }[17,18] )[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: AssignmentExpression[1,18] operator="="
      left: ObjectPattern[1,13]
        properties: Property[3,11] kind="init"
          key: Identifier[3,4] name="a"
          value: MemberExpression[7,10]
            object: Identifier[7,8] name="a"
            property: Identifier[9,10] name="b"
      right: ObjectExpression[16,18]
```

## prints {"mode":"beautify"}: code

```
({ a: a.b } = {});
```

## prints {"mode":"minify"}: code

```
({a:a.b}={});
```

## prints {"mode":"copy"}: code

```
({ a: (a.b) } = {});

```
