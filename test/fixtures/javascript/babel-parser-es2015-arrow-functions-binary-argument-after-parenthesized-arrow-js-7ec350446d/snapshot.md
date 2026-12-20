## tokenizes: tokens

```
name[0,1] +/-[2,3] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] }[12,13] )[13,14] +/-[15,16] ([17,18] name[18,19] )[19,20] ;[20,21] name[22,23] +/-[24,25] ([26,27] ([27,28] )[28,29] =>[30,32] {[33,34] }[34,35] )[35,36] +/-[37,38] name[39,44] ([45,46] name[46,47] )[47,48] ;[48,49] name[50,51] +/-[52,53] ([54,55] ([55,56] )[56,57] =>[58,60] {[61,62] }[62,63] )[63,64] +/-[65,66] name[67,72] ;[72,73] name[74,75] +/-[76,77] ([78,79] ([79,80] )[80,81] =>[82,84] {[85,86] }[86,87] ,[87,88] name[89,90] =>[91,93] name[94,95] )[95,96] ;[96,97] end=98
```

## parses: tree

```
Program[0,98] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: BinaryExpression[0,20] operator="+"
      left: BinaryExpression[0,14] operator="+"
        left: Identifier[0,1] name="a"
        right: ArrowFunctionExpression[5,13]
          body: BlockStatement[11,13]
      right: Identifier[18,19] name="b"
  body[1]: ExpressionStatement[22,49]
    expression: BinaryExpression[22,48] operator="+"
      left: BinaryExpression[22,36] operator="+"
        left: Identifier[22,23] name="a"
        right: ArrowFunctionExpression[27,35]
          body: BlockStatement[33,35]
      right: CallExpression[39,48]
        callee: Identifier[39,44] name="async"
        arguments: Identifier[46,47] name="b"
  body[2]: ExpressionStatement[50,73]
    expression: BinaryExpression[50,72] operator="+"
      left: BinaryExpression[50,64] operator="+"
        left: Identifier[50,51] name="a"
        right: ArrowFunctionExpression[55,63]
          body: BlockStatement[61,63]
      right: Identifier[67,72] name="async"
  body[3]: ExpressionStatement[74,97]
    expression: BinaryExpression[74,96] operator="+"
      left: Identifier[74,75] name="a"
      right: SequenceExpression[79,95]
        expressions[0]: ArrowFunctionExpression[79,87]
          body: BlockStatement[85,87]
        expressions[1]: ArrowFunctionExpression[89,95] expression
          params: Identifier[89,90] name="b"
          body: Identifier[94,95] name="c"
```

## prints {"mode":"beautify"}: code

```
a + (() => {}) + b;
a + (() => {}) + async(b);
a + (() => {}) + async;
a + (() => {}, (b) => c);
```

## prints {"mode":"minify"}: code

```
a+(()=>{})+b;a+(()=>{})+async(b);a+(()=>{})+async;a+(()=>{},b=>c);
```

## prints {"mode":"copy"}: code

```
a + (() => {}) + (b);
a + (() => {}) + async (b);
a + (() => {}) + async;
a + (() => {}, b => c);

```
