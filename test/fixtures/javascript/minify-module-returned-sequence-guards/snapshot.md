## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] )[15,16] {[17,18] name[20,27] .[27,28] name[28,31] ([31,32] name[32,36] ([36,37] )[37,38] )[38,39] ;[39,40] }[41,42] )[42,43] ([43,44] function[44,52] ([53,54] )[54,55] {[56,57] return[59,65] ([66,67] name[67,74] .[74,75] name[75,78] ([78,79] string[79,85|80,84]="step" )[85,86] ,[86,87] num[88,89] )[89,90] ;[90,91] }[92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body: ExpressionStatement[0,95]
    expression: CallExpression[0,94]
      callee: FunctionExpression[1,42]
        params: Identifier[11,15] name="read"
        body: BlockStatement[17,42]
          body: ExpressionStatement[20,40]
            expression: CallExpression[20,39]
              callee: MemberExpression[20,31]
                object: Identifier[20,27] name="console"
                property: Identifier[28,31] name="log"
              arguments: CallExpression[32,38]
                callee: Identifier[32,36] name="read"
      arguments: FunctionExpression[44,93]
        body: BlockStatement[56,93]
          body: ReturnStatement[59,91]
            argument: SequenceExpression[67,89]
              expressions[0]: CallExpression[67,86]
                callee: MemberExpression[67,78]
                  object: Identifier[67,74] name="console"
                  property: Identifier[75,78] name="log"
                arguments: Literal[79,85] value="step" raw="\"step\""
              expressions[1]: Literal[88,89] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function (read) {
    console.log(read());
  }
)(function () {
  return console.log("step"), 3;
});
```

## prints {"mode":"minify"}: code

```
(function(read){console.log(read())})(function(){return console.log("step"),3});
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
console.log((console.log("step"),3));
```

## prints {"mode":"copy"}: code

```
(function (read) {
	console.log(read());
})(function () {
	return (console.log("step"), 3);
});

```
