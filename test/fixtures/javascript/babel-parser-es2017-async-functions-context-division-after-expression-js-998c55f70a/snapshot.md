## tokenizes: tokens

```
void[0,4] name[5,10] function[11,19] name[20,22] ([22,23] )[23,24] {[25,26] }[26,27] regexp[28,34|29,32|33,34]=/foo/g end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: BinaryExpression[0,34] operator="/"
      left: BinaryExpression[0,32] operator="/"
        left: UnaryExpression[0,27] prefix operator="void"
          argument: FunctionExpression[5,27] async
            id: Identifier[20,22] name="fn"
            body: BlockStatement[25,27]
        right: Identifier[29,32] name="foo"
      right: Identifier[33,34] name="g"
```

## prints {"mode":"beautify"}: code

```
void async function fn() {} / foo / g;
```

## prints {"mode":"minify"}: code

```
void async function fn(){}/foo/g;
```

## prints {"mode":"copy"}: code

```
void async function fn() {}
/foo/g
```
