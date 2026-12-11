## tokenizes: tokens

```
true[0,4] ?[5,6] name[7,12] ([12,13] ([13,14] )[14,15] =>[16,18] {[19,20] }[20,21] )[21,22] :[23,24] true[25,29] ;[29,30] true[31,35] ?[36,37] name[38,43] ([43,44] name[44,45] )[45,46] :[46,47] true[48,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: ConditionalExpression[0,29]
      test: Literal[0,4] value=true raw="true"
      consequent: CallExpression[7,22]
        callee: Identifier[7,12] name="async"
        arguments: ArrowFunctionExpression[13,21]
          body: BlockStatement[19,21]
      alternate: Literal[25,29] value=true raw="true"
  body[1]: ExpressionStatement[31,53]
    expression: ConditionalExpression[31,52]
      test: Literal[31,35] value=true raw="true"
      consequent: CallExpression[38,46]
        callee: Identifier[38,43] name="async"
        arguments: Identifier[44,45] name="a"
      alternate: Literal[48,52] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
true ? async(() => {}) : true;
true ? async(a) : true;
```

## prints {"mode":"minify"}: code

```
true?async(()=>{}):true;true?async(a):true;
```

## prints {"mode":"copy"}: code

```
true ? async(() => {}) : true;
true ? async(a): true;

```
