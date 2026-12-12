## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] name[14,15] ,[15,16] name[17,26] :[26,27] name[28,29] ,[29,30] name[31,32] :[32,33] name[34,35] =[36,37] num[38,39] }[40,41] =[42,43] name[44,50] )[50,51] ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,52]
    expression: AssignmentExpression[1,50] operator="="
      left: ObjectPattern[1,41]
        properties[0]: Property[3,15] kind="init"
          key: Identifier[3,12] name="__proto__"
          value: Identifier[14,15] name="a"
        properties[1]: Property[17,29] kind="init"
          key: Identifier[17,26] name="__proto__"
          value: Identifier[28,29] name="b"
        properties[2]: Property[31,39] kind="init"
          key: Identifier[31,32] name="c"
          value: AssignmentPattern[34,39]
            left: Identifier[34,35] name="d"
            right: Literal[38,39] value=0 raw="0"
      right: Identifier[44,50] name="source"
```

## prints {"mode":"beautify"}: code

```
({ __proto__: a, __proto__: b, c: d = 0 } = source);
```

## prints {"mode":"minify"}: code

```
({__proto__:a,__proto__:b,c:d=0}=source);
```
