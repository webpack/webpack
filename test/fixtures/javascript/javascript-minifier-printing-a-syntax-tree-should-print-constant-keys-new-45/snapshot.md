## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] =>[3,5] !/~[5,6] ([6,7] name[7,8] .[8,9] name[9,10] &&[10,12] name[12,13] .[13,14] name[14,15] .[15,16] name[16,17] )[17,18] ;[18,19] name[19,20] =[20,21] name[21,22] =>[22,24] !/~[24,25] ([25,26] {[26,27] }[27,28] .[28,29] name[29,30] ==/!=/===/!==[30,33] num[33,34] &&[34,36] name[36,37] )[37,38] ;[38,39] name[39,40] =[40,41] !/~[41,42] ([42,43] name[43,44] ||[44,46] !/~[46,47] ([47,48] name[48,49] </>/<=/>=[49,50] num[50,51] )[51,52] )[52,53] ;[53,54] name[54,55] =[55,56] !/~[56,57] ([57,58] name[58,59] ||[59,61] !/~[61,62] ([62,63] name[63,64] in[65,67] name[68,69] )[69,70] )[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: Identifier[0,1] name="f"
      right: ArrowFunctionExpression[2,18] expression
        params: Identifier[2,3] name="c"
        body: UnaryExpression[5,18] prefix operator="!"
          argument: LogicalExpression[7,17] operator="&&"
            left: MemberExpression[7,10]
              object: Identifier[7,8] name="c"
              property: Identifier[9,10] name="e"
            right: MemberExpression[12,17]
              object: MemberExpression[12,15]
                object: Identifier[12,13] name="c"
                property: Identifier[14,15] name="e"
              property: Identifier[16,17] name="u"
  body[1]: ExpressionStatement[19,39]
    expression: AssignmentExpression[19,38] operator="="
      left: Identifier[19,20] name="g"
      right: ArrowFunctionExpression[21,38] expression
        params: Identifier[21,22] name="a"
        body: UnaryExpression[24,38] prefix operator="!"
          argument: LogicalExpression[26,37] operator="&&"
            left: BinaryExpression[26,34] operator="==="
              left: MemberExpression[26,30]
                object: ObjectExpression[26,28]
                property: Identifier[29,30] name="a"
              right: Literal[33,34] value=1 raw="1"
            right: Identifier[36,37] name="b"
  body[2]: ExpressionStatement[39,54]
    expression: AssignmentExpression[39,53] operator="="
      left: Identifier[39,40] name="x"
      right: UnaryExpression[41,53] prefix operator="!"
        argument: LogicalExpression[43,52] operator="||"
          left: Identifier[43,44] name="a"
          right: UnaryExpression[46,52] prefix operator="!"
            argument: BinaryExpression[48,51] operator=">"
              left: Identifier[48,49] name="b"
              right: Literal[50,51] value=0 raw="0"
  body[3]: ExpressionStatement[54,71]
    expression: AssignmentExpression[54,71] operator="="
      left: Identifier[54,55] name="x"
      right: UnaryExpression[56,71] prefix operator="!"
        argument: LogicalExpression[58,70] operator="||"
          left: Identifier[58,59] name="a"
          right: UnaryExpression[61,70] prefix operator="!"
            argument: BinaryExpression[63,69] operator="in"
              left: Identifier[63,64] name="b"
              right: Identifier[68,69] name="c"
```

## prints {"mode":"beautify"}: code

```
f = (c) => !(c.e && c.e.u);
g = (a) => !({}.a === 1 && b);
x = !(a || !(b > 0));
x = !(a || !(b in c));
```

## prints {"mode":"minify"}: code

```
f=c=>!(c.e&&c.e.u);g=a=>!({}.a===1&&b);x=!(a||!(b>0));x=!(a||!(b in c));
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
f=a=>!a.e||!a.e.u,g=a=>!0,x=!a&&b>0,x=!a&&b in c;
```

## prints {"mode":"copy"}: code

```
f=c=>!(c.e&&c.e.u);g=a=>!({}.a===1&&b);x=!(a||!(b>0));x=!(a||!(b in c))
```
