## tokenizes: tokens

```
[[0,1] [[1,2] [[2,3] [[3,4] [[4,5] [[5,6] [[6,7] [[7,8] [[8,9] [[9,10] [[10,11] [[11,12] [[12,13] [[13,14] [[14,15] [[15,16] [[16,17] [[17,18] [[18,19] [[19,20] {[20,21] name[21,22] =[22,23] name[23,24] [[24,25] num[25,26] ][26,27] }[27,28] ][28,29] ][29,30] ][30,31] ][31,32] ][32,33] ][33,34] ][34,35] ][35,36] ][36,37] ][37,38] ][38,39] ][39,40] ][40,41] ][41,42] ][42,43] ][43,44] ][44,45] ][45,46] ][46,47] ][47,48] =[48,49] num[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: AssignmentExpression[0,50] operator="="
      left: ArrayPattern[0,48]
        elements: ArrayPattern[1,47]
          elements: ArrayPattern[2,46]
            elements: ArrayPattern[3,45]
              elements: ArrayPattern[4,44]
                elements: ArrayPattern[5,43]
                  elements: ArrayPattern[6,42]
                    elements: ArrayPattern[7,41]
                      elements: ArrayPattern[8,40]
                        elements: ArrayPattern[9,39]
                          elements: ArrayPattern[10,38]
                            elements: ArrayPattern[11,37]
                              elements: ArrayPattern[12,36]
                                elements: ArrayPattern[13,35]
                                  elements: ArrayPattern[14,34]
                                    elements: ArrayPattern[15,33]
                                      elements: ArrayPattern[16,32]
                                        elements: ArrayPattern[17,31]
                                          elements: ArrayPattern[18,30]
                                            elements: ArrayPattern[19,29]
                                              elements: ObjectPattern[20,28]
                                                properties: Property[21,27] shorthand kind="init"
                                                  key: Identifier[21,22] name="a"
                                                  value: AssignmentPattern[21,27]
                                                    left: Identifier[21,22] name="a"
                                                    right: MemberExpression[23,27] computed
                                                      object: Identifier[23,24] name="b"
                                                      property: Literal[25,26] value=0 raw="0"
      right: Literal[49,50] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
[[[[[[[[[[[[[[[[[[[[{ a = b[0] }]]]]]]]]]]]]]]]]]]]] = 0;
```

## prints {"mode":"minify"}: code

```
[[[[[[[[[[[[[[[[[[[[{a=b[0]}]]]]]]]]]]]]]]]]]]]]=0;
```

## prints {"mode":"copy"}: code

```
[[[[[[[[[[[[[[[[[[[[{a=b[0]}]]]]]]]]]]]]]]]]]]]]=0;

```
