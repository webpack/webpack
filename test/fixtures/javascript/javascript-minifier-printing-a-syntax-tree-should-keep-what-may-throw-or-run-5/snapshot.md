## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] ([11,12] name[12,21] ,[21,22] name[23,24] )[24,25] {[26,27] name[28,37] ==/!=/===/!==[38,40] name[41,42] ;[42,43] null[44,48] ==/!=/===/!==[49,51] name[52,53] ;[53,54] void[55,59] num[60,61] ==/!=/===/!==[62,64] name[65,66] ;[66,67] }[68,69] )[69,70] ;[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: ExpressionStatement[0,71]
    expression: CallExpression[0,70]
      callee: Identifier[0,1] name="t"
      arguments: FunctionExpression[2,69]
        params[0]: Identifier[12,21] name="undefined"
        params[1]: Identifier[23,24] name="x"
        body: BlockStatement[26,69]
          body[0]: ExpressionStatement[28,43]
            expression: BinaryExpression[28,42] operator="=="
              left: Identifier[28,37] name="undefined"
              right: Identifier[41,42] name="x"
          body[1]: ExpressionStatement[44,54]
            expression: BinaryExpression[44,53] operator="=="
              left: Literal[44,48] raw="null"
              right: Identifier[52,53] name="x"
          body[2]: ExpressionStatement[55,67]
            expression: BinaryExpression[55,66] operator="=="
              left: UnaryExpression[55,61] prefix operator="void"
                argument: Literal[60,61] value=0 raw="0"
              right: Identifier[65,66] name="x"
```

## prints {"mode":"beautify"}: code

```
t(
  function(undefined, x) {
    undefined == x;
    null == x;
    void 0 == x;
  }
);
```

## prints {"mode":"minify"}: code

```
t(function(undefined,x){undefined==x;null==x;void 0==x});
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
t(function(n,d){n==d});
```

## prints {"mode":"minify","compress":{"pure_conversions":false},"mangle":{}}: code

```
t(function(n,d){n==d});
```

## prints {"mode":"copy"}: code

```
t(function (undefined, x) { undefined == x; null == x; void 0 == x; });
```
