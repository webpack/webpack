## tokenizes: tokens

```
[[0,1] {[1,2] name[3,4] }[5,6] ][6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: ArrayPattern[0,7]
        elements: ObjectPattern[1,6]
          properties: Property[3,4] shorthand kind="init"
            key: Identifier[3,4] name="a"
            value: Identifier[3,4] name="a"
      right: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
[{ a }] = b;
```

## prints {"mode":"minify"}: code

```
[{a}]=b;
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
free: a 3#1, b 10#1
shorthands: 3
```
