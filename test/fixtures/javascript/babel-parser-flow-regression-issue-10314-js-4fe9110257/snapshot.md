## tokenizes: tokens

```
comment[0,8|2,8|0,2]// true[10,14] ?[15,16] name[17,22] .[22,23] name[23,32] ([32,33] )[33,34] :[35,36] null[37,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[10,42]
    expression: ConditionalExpression[10,41]
      test: Literal[10,14] value=true raw="true"
      consequent: CallExpression[17,34]
        callee: MemberExpression[17,32]
          object: Identifier[17,22] name="async"
          property: Identifier[23,32] name="waterfall"
      alternate: Literal[37,41] raw="null"
```

## prints {"mode":"beautify"}: code

```
true ? async.waterfall() : null;
```

## prints {"mode":"minify"}: code

```
true?async.waterfall():null;
```

## prints {"mode":"copy"}: code

```
// @flow

true ? async.waterfall() : null;

```
