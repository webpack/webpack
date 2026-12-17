## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] comment[18,94|20,94|18,20]// comment[97,125|99,125|97,99]// name[128,133] ([134,135] comment[135,142|137,140|135,137]/* name[143,144] )[144,145] ;[145,146] name[150,153] ([153,154] name[157,162] ([163,164] comment[164,171|166,169|164,166]/* name[172,173] )[173,174] )[177,178] ;[178,179] name[183,188] ([189,190] comment[190,200|192,200|190,192]// name[203,204] )[204,205] ;[205,206] name[210,215] ([216,217] comment[217,224|219,222|217,219]/* name[225,226] +/-[227,228] name[229,230] )[230,231] ;[231,232] name[236,241] ([242,243] comment[243,250|245,248|243,245]/* name[251,252] ,[252,253] name[254,255] )[255,256] ;[256,257] name[261,266] ([267,268] comment[268,281|270,279|268,270]/* name[284,285] )[285,286] ;[286,287] comment[291,335|293,335|291,293]// name[338,343] ([344,345] comment[345,358|347,356|345,347]/* name[359,360] )[360,361] ;[361,362] comment[366,428|368,428|366,368]// name[431,436] *[436,437] ([438,439] comment[439,446|441,444|439,441]/* name[447,448] )[448,449] ;[449,450] }[451,452] end=453
```

## parses: tree

```
Program[0,453] sourceType="module"
  body: FunctionDeclaration[0,452] generator
    id: Identifier[10,11] name="f"
    body: BlockStatement[14,452]
      body[0]: ExpressionStatement[128,146]
        expression: YieldExpression[128,145]
          argument: Identifier[143,144] name="a"
      body[1]: ExpressionStatement[150,179]
        expression: CallExpression[150,178]
          callee: Identifier[150,153] name="foo"
          arguments: YieldExpression[157,174]
            argument: Identifier[172,173] name="a"
      body[2]: ExpressionStatement[183,206]
        expression: YieldExpression[183,205]
          argument: Identifier[203,204] name="a"
      body[3]: ExpressionStatement[210,232]
        expression: YieldExpression[210,231]
          argument: BinaryExpression[225,230] operator="+"
            left: Identifier[225,226] name="a"
            right: Identifier[229,230] name="b"
      body[4]: ExpressionStatement[236,257]
        expression: YieldExpression[236,256]
          argument: SequenceExpression[251,255]
            expressions[0]: Identifier[251,252] name="a"
            expressions[1]: Identifier[254,255] name="b"
      body[5]: ExpressionStatement[261,287]
        expression: YieldExpression[261,286]
          argument: Identifier[284,285] name="a"
      body[6]: ExpressionStatement[338,362]
        expression: YieldExpression[338,361]
          argument: Identifier[359,360] name="a"
      body[7]: ExpressionStatement[431,450]
        expression: YieldExpression[431,449] delegate
          argument: Identifier[447,448] name="a"
```

## prints {"mode":"beautify"}: code

```
function* f() {
  yield a;

  foo(yield a);

  yield a;

  yield a + b;

  yield (a, b);

  yield a;
  yield a;
  yield* a;
}
```

## prints {"mode":"minify"}: code

```
function*f(){yield a;foo(yield a);yield a;yield a+b;yield(a,b);yield a;yield a;yield*a}
```

## prints {"mode":"copy"}: code

```
function* f() {
  // Line terminators are not allowed between `yield` and its argument, so the
  // parentheses must be kept.
  yield (/*
  */ a);

  foo(
  yield (/*
  */ a)
  );

  yield (// comment
  a);

  yield (/*
  */ a + b);

  yield (/*
  */ a, b);

  yield (/* comment */
  a);

  // Safe, the comment is printed on one line.
  yield (/* comment */ a);

  // `yield*` is not restricted, but it is printed the same way.
  yield* (/*
  */ a);
}

```
