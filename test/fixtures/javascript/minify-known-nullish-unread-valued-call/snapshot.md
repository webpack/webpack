## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] void[13,17] name[18,21] )[21,22] ??[23,25] ([26,27] name[27,31] ==/!=/===/!==[32,35] name[36,40] )[40,41] )[41,42] ;[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: ExpressionStatement[0,43]
    expression: CallExpression[0,42]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: LogicalExpression[12,41] operator="??"
        left: UnaryExpression[13,21] prefix operator="void"
          argument: Identifier[18,21] name="foo"
        right: BinaryExpression[27,40] operator="!=="
          left: Identifier[27,31] name="bar1"
          right: Identifier[36,40] name="bar2"
```

## prints {"mode":"beautify"}: code

```
console.log(void foo ?? bar1 !== bar2);
```

## prints {"mode":"minify"}: code

```
console.log(void foo??bar1!==bar2);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
console.log((foo,bar1!==bar2));
```

## prints {"mode":"copy"}: code

```
console.log((void foo) ?? (bar1 !== bar2));

```
