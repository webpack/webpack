## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] [[3,4] name[4,5] ([5,6] )[6,7] ][7,8] .[8,9] name[9,15] ([15,16] num[16,17] )[17,18] .[18,19] name[19,23] ([23,24] )[24,25] ,[25,26] [[26,27] num[27,28] ][28,29] .[29,30] name[30,36] ([36,37] [[37,38] name[38,39] ([39,40] )[40,41] ][41,42] )[42,43] .[43,44] name[44,48] ([48,49] )[49,50] ,[50,51] [[51,52] num[52,53] ][53,54] .[54,55] name[55,61] ([61,62] ([62,63] name[63,64] ([64,65] )[65,66] ,[66,67] num[67,68] )[68,69] )[69,70] .[70,71] name[71,75] ([75,76] )[76,77] ,[77,78] [[78,79] num[79,80] ][80,81] .[81,82] name[82,88] ([88,89] void[89,93] num[94,95] ,[95,96] null[96,100] )[100,101] .[101,102] name[102,106] ([106,107] )[107,108] ][108,109] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body: ExpressionStatement[0,109]
    expression: AssignmentExpression[0,109] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,109]
        elements[0]: CallExpression[3,25]
          callee: MemberExpression[3,23]
            object: CallExpression[3,18]
              callee: MemberExpression[3,15]
                object: ArrayExpression[3,8]
                  elements: CallExpression[4,7]
                    callee: Identifier[4,5] name="g"
                property: Identifier[9,15] name="concat"
              arguments: Literal[16,17] value=1 raw="1"
            property: Identifier[19,23] name="join"
        elements[1]: CallExpression[26,50]
          callee: MemberExpression[26,48]
            object: CallExpression[26,43]
              callee: MemberExpression[26,36]
                object: ArrayExpression[26,29]
                  elements: Literal[27,28] value=1 raw="1"
                property: Identifier[30,36] name="concat"
              arguments: ArrayExpression[37,42]
                elements: CallExpression[38,41]
                  callee: Identifier[38,39] name="g"
            property: Identifier[44,48] name="join"
        elements[2]: CallExpression[51,77]
          callee: MemberExpression[51,75]
            object: CallExpression[51,70]
              callee: MemberExpression[51,61]
                object: ArrayExpression[51,54]
                  elements: Literal[52,53] value=1 raw="1"
                property: Identifier[55,61] name="concat"
              arguments: SequenceExpression[63,68]
                expressions[0]: CallExpression[63,66]
                  callee: Identifier[63,64] name="g"
                expressions[1]: Literal[67,68] value=2 raw="2"
            property: Identifier[71,75] name="join"
        elements[3]: CallExpression[78,108]
          callee: MemberExpression[78,106]
            object: CallExpression[78,101]
              callee: MemberExpression[78,88]
                object: ArrayExpression[78,81]
                  elements: Literal[79,80] value=1 raw="1"
                property: Identifier[82,88] name="concat"
              arguments[0]: UnaryExpression[89,95] prefix operator="void"
                argument: Literal[94,95] value=0 raw="0"
              arguments[1]: Literal[96,100] raw="null"
            property: Identifier[102,106] name="join"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    [g()].concat(1).join(),
    [1].concat([g()]).join(),
    [1].concat((g(), 2)).join(),
    [1].concat(void 0, null).join()
  ];
```

## prints {"mode":"minify"}: code

```
x=[[g()].concat(1).join(),[1].concat([g()]).join(),[1].concat((g(),2)).join(),[1].concat(void 0,null).join()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[g(),1].join(),[1,g()].join(),[1].concat((g(),2)).join(),"1,,"];
```

## prints {"mode":"copy"}: code

```
x=[[g()].concat(1).join(),[1].concat([g()]).join(),[1].concat((g(),2)).join(),[1].concat(void 0,null).join()]
```
