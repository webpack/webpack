## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ,[3,4] name[5,6] =[7,8] num[9,10] }[10,11] =[12,13] name[14,17] )[17,18] ;[18,19] [[20,21] name[21,22] =[23,24] num[25,26] ,[26,27] ...[28,31] name[31,32] ][32,33] =[34,35] name[36,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[1,17] operator="="
      left: ObjectPattern[1,11]
        properties[0]: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: Identifier[2,3] name="a"
        properties[1]: Property[5,10] shorthand kind="init"
          key: Identifier[5,6] name="b"
          value: AssignmentPattern[5,10]
            left: Identifier[5,6] name="b"
            right: Literal[9,10] value=1 raw="1"
      right: Identifier[14,17] name="obj"
  body[1]: ExpressionStatement[20,40]
    expression: AssignmentExpression[20,39] operator="="
      left: ArrayPattern[20,33]
        elements[0]: AssignmentPattern[21,26]
          left: Identifier[21,22] name="x"
          right: Literal[25,26] value=2 raw="2"
        elements[1]: RestElement[28,32]
          argument: Identifier[31,32] name="r"
      right: Identifier[36,39] name="arr"
```

## prints {"mode":"beautify"}: code

```
({ a, b = 1 } = obj);
[x = 2, ...r] = arr;
```

## prints {"mode":"minify"}: code

```
({a,b=1}=obj);[x=2,...r]=arr;
```

## prints {"mode":"copy"}: code

```
({a, b = 1} = obj); [x = 2, ...r] = arr;
```
