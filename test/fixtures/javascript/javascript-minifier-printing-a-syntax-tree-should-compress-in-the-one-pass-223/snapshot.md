## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] string[3,8|4,7]="abc" [[8,9] num[9,10] ][10,11] ,[11,12] string[12,17|13,16]="abc" [[17,18] string[18,21|19,20]="1" ][21,22] ,[22,23] string[23,28|24,27]="abc" [[28,29] num[29,30] ][30,31] ,[31,32] string[32,37|33,36]="abc" [[37,38] string[38,42|39,41]="01" ][42,43] ,[43,44] string[44,58|45,57]="😀" [[58,59] num[59,60] ][60,61] ,[61,62] string[62,67|63,66]="abc" [[67,68] num[68,69] ][69,70] ([70,71] )[71,72] ][72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body: ExpressionStatement[0,73]
    expression: AssignmentExpression[0,73] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,73]
        elements[0]: MemberExpression[3,11] computed
          object: Literal[3,8] value="abc" raw="\"abc\""
          property: Literal[9,10] value=1 raw="1"
        elements[1]: MemberExpression[12,22] computed
          object: Literal[12,17] value="abc" raw="\"abc\""
          property: Literal[18,21] value="1" raw="\"1\""
        elements[2]: MemberExpression[23,31] computed
          object: Literal[23,28] value="abc" raw="\"abc\""
          property: Literal[29,30] value=5 raw="5"
        elements[3]: MemberExpression[32,43] computed
          object: Literal[32,37] value="abc" raw="\"abc\""
          property: Literal[38,42] value="01" raw="\"01\""
        elements[4]: MemberExpression[44,61] computed
          object: Literal[44,58] value="😀" raw="\"\\ud83d\\ude00\""
          property: Literal[59,60] value=1 raw="1"
        elements[5]: CallExpression[62,72]
          callee: MemberExpression[62,70] computed
            object: Literal[62,67] value="abc" raw="\"abc\""
            property: Literal[68,69] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = ["abc"[1], "abc"["1"], "abc"[5], "abc"["01"], "😀"[1], "abc"[1]()];
```

## prints {"mode":"minify"}: code

```
x=["abc"[1],"abc"["1"],"abc"[5],"abc"["01"],"😀"[1],"abc"[1]()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=["b","b",void 0,void 0,"\ude00","abc"[1]()];
```

## prints {"mode":"copy"}: code

```
x=["abc"[1],"abc"["1"],"abc"[5],"abc"["01"],"\ud83d\ude00"[1],"abc"[1]()]
```
