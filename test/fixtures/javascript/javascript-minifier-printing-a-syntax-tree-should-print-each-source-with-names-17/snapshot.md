## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[13,14] name[15,20] ;[20,21] name[22,27] name[28,29] ;[29,30] name[31,36] *[36,37] name[38,39] ;[39,40] name[41,42] =[43,44] name[45,50] name[51,52] ;[52,53] ([54,55] name[55,60] name[61,62] )[62,63] +/-[64,65] num[66,67] }[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: FunctionDeclaration[0,69] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[13,69]
      body[0]: ExpressionStatement[15,21]
        expression: YieldExpression[15,20]
      body[1]: ExpressionStatement[22,30]
        expression: YieldExpression[22,29]
          argument: Identifier[28,29] name="a"
      body[2]: ExpressionStatement[31,40]
        expression: YieldExpression[31,39] delegate
          argument: Identifier[38,39] name="b"
      body[3]: ExpressionStatement[41,53]
        expression: AssignmentExpression[41,52] operator="="
          left: Identifier[41,42] name="x"
          right: YieldExpression[45,52]
            argument: Identifier[51,52] name="c"
      body[4]: ExpressionStatement[54,67]
        expression: BinaryExpression[54,67] operator="+"
          left: YieldExpression[55,62]
            argument: Identifier[61,62] name="d"
          right: Literal[66,67] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function* g() {
  yield;
  yield a;
  yield* b;
  x = yield c;
  (yield d) + 1;
}
```

## prints {"mode":"minify"}: code

```
function*g(){yield;yield a;yield*b;x=yield c;(yield d)+1}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function*g(){yield,yield a,yield*b,x=yield c,(yield d)+1}
```

## prints {"mode":"copy"}: code

```
function* g(){ yield; yield a; yield* b; x = yield c; (yield d) + 1 }
```
