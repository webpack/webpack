## tokenizes: tokens

```
[[0,1] name[1,2] =[3,4] num[5,6] ,[6,7] {[8,9] name[10,11] =[12,13] num[14,15] }[16,17] ][17,18] =[19,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: ArrayPattern[0,18]
        elements[0]: AssignmentPattern[1,6]
          left: Identifier[1,2] name="a"
          right: Literal[5,6] value=1 raw="1"
        elements[1]: ObjectPattern[8,17]
          properties: Property[10,15] shorthand kind="init"
            key: Identifier[10,11] name="b"
            value: AssignmentPattern[10,15]
              left: Identifier[10,11] name="b"
              right: Literal[14,15] value=2 raw="2"
      right: Identifier[21,22] name="c"
```

## prints {"mode":"beautify"}: code

```
[a = 1, { b = 2 }] = c;
```

## prints {"mode":"minify"}: code

```
[a=1,{b=2}]=c;
```
