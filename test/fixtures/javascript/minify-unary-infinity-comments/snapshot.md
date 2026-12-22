## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] comment[12,34|14,32|12,14]/* +/-[35,36] ([36,37] num[37,38] /[39,40] num[41,42] )[42,43] )[43,44] ;[44,45] name[46,53] .[53,54] name[54,57] ([57,58] +/-[58,59] ([59,60] comment[60,81|62,79|60,62]/* ([82,83] num[83,84] /[85,86] num[87,88] )[88,89] *[90,91] num[92,93] )[93,94] )[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] +/-[109,110] ([110,111] ([111,112] num[112,113] /[114,115] num[116,117] )[117,118] *[119,120] num[121,122] comment[123,144|125,142|123,125]/* )[144,145] )[145,146] ;[146,147] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: ExpressionStatement[0,45]
    expression: CallExpression[0,44]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: UnaryExpression[35,43] prefix operator="-"
        argument: BinaryExpression[37,42] operator="/"
          left: Literal[37,38] value=2 raw="2"
          right: Literal[41,42] value=0 raw="0"
  body[1]: ExpressionStatement[46,96]
    expression: CallExpression[46,95]
      callee: MemberExpression[46,57]
        object: Identifier[46,53] name="console"
        property: Identifier[54,57] name="log"
      arguments: UnaryExpression[58,94] prefix operator="-"
        argument: BinaryExpression[82,93] operator="*"
          left: BinaryExpression[83,88] operator="/"
            left: Literal[83,84] value=3 raw="3"
            right: Literal[87,88] value=0 raw="0"
          right: Literal[92,93] value=2 raw="2"
  body[2]: ExpressionStatement[97,147]
    expression: CallExpression[97,146]
      callee: MemberExpression[97,108]
        object: Identifier[97,104] name="console"
        property: Identifier[105,108] name="log"
      arguments: UnaryExpression[109,145] prefix operator="-"
        argument: BinaryExpression[111,122] operator="*"
          left: BinaryExpression[112,117] operator="/"
            left: Literal[112,113] value=3 raw="3"
            right: Literal[116,117] value=0 raw="0"
          right: Literal[121,122] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
console.log(-(2 / 0));
console.log(-(3 / 0 * 2));
console.log(-(3 / 0 * 2));
```

## prints {"mode":"minify"}: code

```
console.log(-(2/0));console.log(-(3/0*2));console.log(-(3/0*2));
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-2/0),console.log(-(/*! infinity-inner */3/0*2)),console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-2/0);console.log(-(/*! infinity-inner */3/0*2));console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-(2/0));console.log(-(/*! infinity-inner */3/0*2));console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{},"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-2/0),console.log(-(/*! infinity-inner */3/0*2)),console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{"defaults":false},"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-2/0);console.log(-(/*! infinity-inner */3/0*2));console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":false,"format":{"comments":"all"}}: code

```
console.log(/*! infinity-before */-(2/0));console.log(-(/*! infinity-inner */3/0*2));console.log(-(3/0*2/*! infinity-after */));
```

## prints {"mode":"copy"}: code

```
console.log(/*! infinity-before */ -(2 / 0));
console.log(-(/*! infinity-inner */ (3 / 0) * 2));
console.log(-((3 / 0) * 2 /*! infinity-after */));

```
