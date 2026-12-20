## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] {[4,5] name[5,6] :[6,7] {[8,9] name[9,10] =[11,12] num[13,14] }[14,15] }[15,16] ][16,17] =[18,19] name[20,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,23] operator="="
      left: ArrayPattern[0,17]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: ObjectPattern[4,16]
          properties: Property[5,15] kind="init"
            key: Identifier[5,6] name="b"
            value: ObjectPattern[8,15]
              properties: Property[9,14] shorthand kind="init"
                key: Identifier[9,10] name="c"
                value: AssignmentPattern[9,14]
                  left: Identifier[9,10] name="c"
                  right: Literal[13,14] value=1 raw="1"
      right: Identifier[20,23] name="arr"
```

## prints {"mode":"beautify"}: code

```
[a, { b: { c = 1 } }] = arr;
```

## prints {"mode":"minify"}: code

```
[a,{b:{c=1}}]=arr;
```

## prints {"mode":"copy"}: code

```
[a, {b: {c = 1}}] = arr
```
