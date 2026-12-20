## tokenizes: tokens

```
([0,1] )[1,2] =>[3,5] {[6,7] }[7,8] regexp[9,12|10,11]=/=/ ;[12,13] name[14,15] ?[16,17] name[18,19] :[20,21] name[22,23] =>[24,26] {[27,28] }[28,29] regexp[30,33|31,32]=/=/ ;[33,34] name[35,36] ?[37,38] name[39,40] :[41,42] name[43,44] ?[45,46] name[47,48] :[49,50] name[51,52] =>[53,55] {[56,57] }[57,58] regexp[59,62|60,61]=/=/ ;[62,63] name[64,65] ?[66,67] name[68,69] :[70,71] name[72,73] =[74,75] ([76,77] )[77,78] =>[79,81] {[82,83] }[83,84] regexp[85,88|86,87]=/=/ ;[88,89] name[90,91] ?[92,93] name[94,95] :[96,97] name[98,99] _=[100,103] ([104,105] )[105,106] =>[107,109] {[110,111] }[111,112] regexp[113,117|114,115|116,117]=/=/g ;[117,118] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: ArrowFunctionExpression[0,8]
      body: BlockStatement[6,8]
  body[1]: ExpressionStatement[9,13]
    expression: Literal[9,12] raw="/=/"
  body[2]: ExpressionStatement[14,29]
    expression: ConditionalExpression[14,29]
      test: Identifier[14,15] name="a"
      consequent: Identifier[18,19] name="b"
      alternate: ArrowFunctionExpression[22,29]
        params: Identifier[22,23] name="c"
        body: BlockStatement[27,29]
  body[3]: ExpressionStatement[30,34]
    expression: Literal[30,33] raw="/=/"
  body[4]: ExpressionStatement[35,58]
    expression: ConditionalExpression[35,58]
      test: Identifier[35,36] name="a"
      consequent: Identifier[39,40] name="b"
      alternate: ConditionalExpression[43,58]
        test: Identifier[43,44] name="c"
        consequent: Identifier[47,48] name="d"
        alternate: ArrowFunctionExpression[51,58]
          params: Identifier[51,52] name="e"
          body: BlockStatement[56,58]
  body[5]: ExpressionStatement[59,63]
    expression: Literal[59,62] raw="/=/"
  body[6]: ExpressionStatement[64,84]
    expression: ConditionalExpression[64,84]
      test: Identifier[64,65] name="a"
      consequent: Identifier[68,69] name="b"
      alternate: AssignmentExpression[72,84] operator="="
        left: Identifier[72,73] name="x"
        right: ArrowFunctionExpression[76,84]
          body: BlockStatement[82,84]
  body[7]: ExpressionStatement[85,89]
    expression: Literal[85,88] raw="/=/"
  body[8]: ExpressionStatement[90,112]
    expression: ConditionalExpression[90,112]
      test: Identifier[90,91] name="a"
      consequent: Identifier[94,95] name="b"
      alternate: AssignmentExpression[98,112] operator="??="
        left: Identifier[98,99] name="x"
        right: ArrowFunctionExpression[104,112]
          body: BlockStatement[110,112]
  body[9]: ExpressionStatement[113,118]
    expression: Literal[113,117] raw="/=/g"
```

## prints {"mode":"beautify"}: code

```
() => {};
/=/;
a ? b : (c) => {};
/=/;
a ? b : c ? d : (e) => {};
/=/;
a ? b : x = () => {};
/=/;
a ? b : x ??= () => {};
/=/g;
```

## prints {"mode":"minify"}: code

```
()=>{};/=/;a?b:c=>{};/=/;a?b:c?d:e=>{};/=/;a?b:x=()=>{};/=/;a?b:x??=()=>{};/=/g;
```

## prints {"mode":"copy"}: code

```
() => {}
/=/;
a ? b : c => {}
/=/;
a ? b : c ? d : e => {}
/=/;
a ? b : x = () => {}
/=/;
a ? b : x ??= () => {}
/=/g;

```
