## tokenizes: tokens

```
[[0,1] [[4,5] [[10,11] [[18,19] num[28,29] ,[29,30] num[39,40] ,[40,41] num[58,59] ,[59,60] string[61,117|62,116]="looooooooooooooooooooooooooooooooooooooooooooooooooong" ,[117,118] string[127,183|128,182]="looooooooooooooooooooooooooooooooooooooooooooooooooong" ,[183,184] ][191,192] ][197,198] ][201,202] ][203,204] end=205
```

## parses: tree

```
Program[0,205] sourceType="module"
  body: ExpressionStatement[0,204]
    expression: ArrayExpression[0,204]
      elements: ArrayExpression[4,202]
        elements: ArrayExpression[10,198]
          elements: ArrayExpression[18,192]
            elements[0]: Literal[28,29] value=1 raw="1"
            elements[1]: Literal[39,40] value=2 raw="2"
            elements[2]: Literal[58,59] value=3 raw="3"
            elements[3]: Literal[61,117] value="looooooooooooooooooooooooooooooooooooooooooooooooooong" raw="\"looooooooooooooooooooooooooooooooooooooooooooooooooong\""
            elements[4]: Literal[127,183] value="looooooooooooooooooooooooooooooooooooooooooooooooooong" raw="\"looooooooooooooooooooooooooooooooooooooooooooooooooong\""
```

## prints {"mode":"beautify"}: code

```
[
  [
    [
      [
        1,
        2,
        3,
        "looooooooooooooooooooooooooooooooooooooooooooooooooong",
        "looooooooooooooooooooooooooooooooooooooooooooooooooong"
      ]
    ]
  ]
];
```

## prints {"mode":"minify"}: code

```
[[[[1,2,3,"looooooooooooooooooooooooooooooooooooooooooooooooooong","looooooooooooooooooooooooooooooooooooooooooooooooooong"]]]];
```

## prints {"mode":"copy"}: code

```
[
  [
    [
      [
        1,
        2,
                3, "looooooooooooooooooooooooooooooooooooooooooooooooooong",
        "looooooooooooooooooooooooooooooooooooooooooooooooooong",
      ]
    ]
  ]
]

```
