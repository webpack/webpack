## tokenizes: tokens

```
;[0,1] comment[1,8|3,6|1,3]/* comment[9,39|11,37|9,11]/* ([40,41] {[41,42] }[42,43] )[43,44] .[44,45] name[45,48] .[48,49] name[49,56] ([56,57] name[57,64] )[64,65] ;[66,67] comment[67,97|69,95|67,69]/* comment[98,105|100,103|98,100]/* ([106,107] {[107,108] }[108,109] )[109,110] .[110,111] name[111,114] .[114,115] name[115,122] ([122,123] name[123,130] )[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: EmptyStatement[0,1]
  body[1]: ExpressionStatement[40,67]
    expression: CallExpression[40,65]
      callee: MemberExpression[40,56]
        object: MemberExpression[40,48]
          object: ObjectExpression[41,43]
          property: Identifier[45,48] name="bar"
        property: Identifier[49,56] name="forEach"
      arguments: Identifier[57,64] name="doStuff"
  body[2]: ExpressionStatement[106,131]
    expression: CallExpression[106,131]
      callee: MemberExpression[106,122]
        object: MemberExpression[106,114]
          object: ObjectExpression[107,109]
          property: Identifier[111,114] name="bar"
        property: Identifier[115,122] name="forEach"
      arguments: Identifier[123,130] name="doStuff"
```

## prints {"mode":"beautify"}: code

```
({}).bar.forEach(doStuff);
({}).bar.forEach(doStuff);
```

## prints {"mode":"minify"}: code

```
({}).bar.forEach(doStuff);({}).bar.forEach(doStuff);
```

## prints {"mode":"copy"}: code

```
;/* 2 */ /** @type {{bar: string[]}} */ ({}).bar.forEach(doStuff)
;/** @type {{bar: string[]}} */ /* 2 */ ({}).bar.forEach(doStuff)

```
