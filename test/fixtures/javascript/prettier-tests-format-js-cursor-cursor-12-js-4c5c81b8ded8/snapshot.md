## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,102|76,102|74,76]// comment[103,178|105,178|103,105]// comment[179,255|181,255|179,181]// comment[256,276|258,276|256,258]// [[277,278] [[281,282] [[287,288] [[295,296] num[305,306] ,[306,307] num[316,317] ,[317,318] num[327,328] ,[336,337] string[337,393|338,392]="looooooooooooooooooooooooooooooooooooooooooooooooooong" ,[393,394] string[403,459|404,458]="looooooooooooooooooooooooooooooooooooooooooooooooooong" ,[459,460] ][467,468] ][473,474] ][477,478] ][479,480] end=481
```

## parses: tree

```
Program[0,481] sourceType="module"
  body: ExpressionStatement[277,480]
    expression: ArrayExpression[277,480]
      elements: ArrayExpression[281,478]
        elements: ArrayExpression[287,474]
          elements: ArrayExpression[295,468]
            elements[0]: Literal[305,306] value=1 raw="1"
            elements[1]: Literal[316,317] value=2 raw="2"
            elements[2]: Literal[327,328] value=3 raw="3"
            elements[3]: Literal[337,393] value="looooooooooooooooooooooooooooooooooooooooooooooooooong" raw="\"looooooooooooooooooooooooooooooooooooooooooooooooooong\""
            elements[4]: Literal[403,459] value="looooooooooooooooooooooooooooooooooooooooooooooooooong" raw="\"looooooooooooooooooooooooooooooooooooooooooooooooooong\""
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
// At the time of adding this test, the cursor positioning we end up with
// here seems clearly wrong.
// I'm adding the test case anyway to demonstrate the brokenness and ensure
// that if a future changes fixes it, it'll be obvious from the PR diff that
// the fix happened.
[
  [
    [
      [
        1,
        2,
        3        ,"looooooooooooooooooooooooooooooooooooooooooooooooooong",
        "looooooooooooooooooooooooooooooooooooooooooooooooooong",
      ]
    ]
  ]
]

```
