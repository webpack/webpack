## tokenizes: tokens

```
[[0,1] ...[1,4] {[4,5] name[6,7] }[8,9] ][9,10] =[11,12] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: ArrayPattern[0,10]
        elements: RestElement[1,9]
          argument: ObjectPattern[4,9]
            properties: Property[6,7] shorthand kind="init"
              key: Identifier[6,7] name="a"
              value: Identifier[6,7] name="a"
      right: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
[...{ a }] = b;
```

## prints {"mode":"minify"}: code

```
[...{a}]=b;
```

## prints {"mode":"copy"}: code

```
[...{ a }] = b
```
