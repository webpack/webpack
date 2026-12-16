## tokenizes: tokens

```
name[0,3] ([3,4] string[4,10|5,9]="head" )[10,11] ,[11,12] ([12,13] void[13,17] name[18,21] )[21,22] ??[23,25] ([26,27] name[27,31] ==/!=/===/!==[32,35] name[36,40] )[40,41] ,[41,42] name[42,45] ([45,46] string[46,52|47,51]="tail" )[52,53] ;[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: ExpressionStatement[0,54]
    expression: SequenceExpression[0,53]
      expressions[0]: CallExpression[0,11]
        callee: Identifier[0,3] name="log"
        arguments: Literal[4,10] value="head" raw="\"head\""
      expressions[1]: LogicalExpression[12,41] operator="??"
        left: UnaryExpression[13,21] prefix operator="void"
          argument: Identifier[18,21] name="foo"
        right: BinaryExpression[27,40] operator="!=="
          left: Identifier[27,31] name="bar1"
          right: Identifier[36,40] name="bar2"
      expressions[2]: CallExpression[42,53]
        callee: Identifier[42,45] name="log"
        arguments: Literal[46,52] value="tail" raw="\"tail\""
```

## prints {"mode":"beautify"}: code

```
log("head"), void foo ?? bar1 !== bar2, log("tail");
```

## prints {"mode":"minify"}: code

```
log("head"),void foo??bar1!==bar2,log("tail");
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
log(`head`),foo,bar1,bar2,log(`tail`);
```

## prints {"mode":"copy"}: code

```
log("head"),(void foo) ?? (bar1 !== bar2),log("tail");

```
