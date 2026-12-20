## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] =[15,16] name[16,17] ==/!=/===/!==[17,19] name[19,20] ?[20,21] name[21,22] :[22,23] name[23,24] ;[24,25] name[25,26] =[26,27] name[27,28] ==/!=/===/!==[28,30] null[30,34] ?[34,35] name[35,36] :[36,37] name[37,38] +/-[38,39] name[39,40] ;[40,41] name[41,42] =[42,43] name[43,44] ==/!=/===/!==[44,46] null[46,50] ?[50,51] name[51,52] :[52,53] new[53,56] name[57,58] }[58,59] name[59,60] =[60,61] ([61,62] name[62,63] ,[63,64] name[64,65] )[65,66] ?[66,67] ([67,68] name[68,69] ,[69,70] name[70,71] )[71,72] ?[72,73] name[73,74] :[74,75] name[75,76] :[76,77] name[77,78] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: FunctionDeclaration[0,59]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,59]
      body[0]: ExpressionStatement[14,25]
        expression: AssignmentExpression[14,24] operator="="
          left: Identifier[14,15] name="x"
          right: ConditionalExpression[16,24]
            test: BinaryExpression[16,20] operator="!="
              left: Identifier[16,17] name="a"
              right: Identifier[19,20] name="b"
            consequent: Identifier[21,22] name="a"
            alternate: Identifier[23,24] name="c"
      body[1]: ExpressionStatement[25,41]
        expression: AssignmentExpression[25,40] operator="="
          left: Identifier[25,26] name="x"
          right: ConditionalExpression[27,40]
            test: BinaryExpression[27,34] operator="!="
              left: Identifier[27,28] name="a"
              right: Literal[30,34] raw="null"
            consequent: Identifier[35,36] name="a"
            alternate: BinaryExpression[37,40] operator="+"
              left: Identifier[37,38] name="b"
              right: Identifier[39,40] name="c"
      body[2]: ExpressionStatement[41,58]
        expression: AssignmentExpression[41,58] operator="="
          left: Identifier[41,42] name="x"
          right: ConditionalExpression[43,58]
            test: BinaryExpression[43,50] operator="!="
              left: Identifier[43,44] name="a"
              right: Literal[46,50] raw="null"
            consequent: Identifier[51,52] name="a"
            alternate: NewExpression[53,58]
              callee: Identifier[57,58] name="B"
  body[1]: ExpressionStatement[59,78]
    expression: AssignmentExpression[59,78] operator="="
      left: Identifier[59,60] name="x"
      right: ConditionalExpression[61,78]
        test: SequenceExpression[62,65]
          expressions[0]: Identifier[62,63] name="a"
          expressions[1]: Identifier[64,65] name="b"
        consequent: ConditionalExpression[67,76]
          test: SequenceExpression[68,71]
            expressions[0]: Identifier[68,69] name="c"
            expressions[1]: Identifier[70,71] name="d"
          consequent: Identifier[73,74] name="e"
          alternate: Identifier[75,76] name="f"
        alternate: Identifier[77,78] name="f"
```

## prints {"mode":"beautify"}: code

```
function k(a) {
  x = a != b ? a : c;
  x = a != null ? a : b + c;
  x = a != null ? a : new B();
}
x = (a, b) ? (c, d) ? e : f : f;
```

## prints {"mode":"minify"}: code

```
function k(a){x=a!=b?a:c;x=a!=null?a:b+c;x=a!=null?a:new B}x=(a,b)?(c,d)?e:f:f;
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
function k(a){x=a!=b?a:c,x=a??b+c,x=a??new B}x=(a,b)&&(c,d)?e:f;
```

## prints {"mode":"copy"}: code

```
function k(a){x=a!=b?a:c;x=a!=null?a:b+c;x=a!=null?a:new B}x=(a,b)?(c,d)?e:f:f
```
