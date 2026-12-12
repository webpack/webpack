## tokenizes: tokens

```
([0,1] {[1,2] [[3,4] name[4,5] ][5,6] :[6,7] num[8,9] ,[9,10] name[11,12] ,[12,13] string[14,17|15,16]="c" :[17,18] num[19,20] ,[20,21] num[22,23] :[23,24] name[25,26] }[27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ObjectExpression[1,28]
      properties[0]: Property[3,9] computed kind="init"
        key: Identifier[4,5] name="a"
        value: Literal[8,9] value=1 raw="1"
      properties[1]: Property[11,12] shorthand kind="init"
        key: Identifier[11,12] name="b"
        value: Identifier[11,12] name="b"
      properties[2]: Property[14,20] kind="init"
        key: Literal[14,17] value="c" raw="'c'"
        value: Literal[19,20] value=2 raw="2"
      properties[3]: Property[22,26] kind="init"
        key: Literal[22,23] value=3 raw="3"
        value: Identifier[25,26] name="d"
```

## prints {"mode":"beautify"}: code

```
({ [a]: 1, b: b, c: 2, 3: d });
```

## prints {"mode":"minify"}: code

```
({[a]:1,b:b,c:2,3:d});
```

## prints {"mode":"copy"}: code

```
({ [a]: 1, b, 'c': 2, 3: d });
```
