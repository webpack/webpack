## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] num[28,29] )[29,30] ;[30,31] }[32,33] )[33,34] .[34,35] name[35,39] ([39,40] this[40,44] )[44,45] ;[45,46] name[47,54] .[54,55] name[55,58] ([58,59] num[59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,46]
    expression: CallExpression[0,45]
      callee: MemberExpression[0,39]
        object: FunctionExpression[1,33]
          body: BlockStatement[13,33]
            body: ExpressionStatement[16,31]
              expression: CallExpression[16,30]
                callee: MemberExpression[16,27]
                  object: Identifier[16,23] name="console"
                  property: Identifier[24,27] name="log"
                arguments: Literal[28,29] value=1 raw="1"
        property: Identifier[35,39] name="call"
      arguments: ThisExpression[40,44]
  body[1]: ExpressionStatement[47,62]
    expression: CallExpression[47,61]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments: Literal[59,60] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log(1);
  }
).call(this);
console.log(2);
```

## prints {"mode":"minify"}: code

```
(function(){console.log(1)}).call(this);console.log(2);
```

## prints {"mode":"minify","compress":{}}: code

```
(function(){console.log(1)}).call(this),console.log(2);
```

## prints {"mode":"copy"}: code

```
(function () {
	console.log(1);
}).call(this);
console.log(2);

```
