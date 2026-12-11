## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[3,4] =[4,5] num[5,6] ,[6,7] [[7,8] name[8,9] ,[9,10] ...[10,13] name[13,14] [[14,15] num[15,16] ][16,17] ][17,18] =[18,19] {[19,20] }[20,21] ][21,22] =[22,23] num[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: ArrayPattern[0,22]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: AssignmentPattern[3,6]
          left: Identifier[3,4] name="b"
          right: Literal[5,6] value=0 raw="0"
        elements[2]: AssignmentPattern[7,21]
          left: ArrayPattern[7,18]
            elements[0]: Identifier[8,9] name="c"
            elements[1]: RestElement[10,17]
              argument: MemberExpression[13,17] computed
                object: Identifier[13,14] name="a"
                property: Literal[15,16] value=0 raw="0"
          right: ObjectExpression[19,21]
      right: Literal[23,24] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[a, b = 0, [c, ...a[0]] = {}] = 0;
```

## prints {"mode":"minify"}: code

```
[a,b=0,[c,...a[0]]={}]=0;
```

## prints {"mode":"copy"}: code

```
[a,b=0,[c,...a[0]]={}]=0;

```
