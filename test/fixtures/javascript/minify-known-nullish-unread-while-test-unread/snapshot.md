## tokenizes: tokens

```
while[0,5] ([5,6] ([6,7] void[7,11] name[12,15] )[15,16] ??[17,19] ([20,21] name[21,25] ==/!=/===/!==[26,29] name[30,34] )[34,35] )[35,36] {[36,37] break[37,42] }[42,43] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: WhileStatement[0,43]
    test: LogicalExpression[6,35] operator="??"
      left: UnaryExpression[7,15] prefix operator="void"
        argument: Identifier[12,15] name="foo"
      right: BinaryExpression[21,34] operator="!=="
        left: Identifier[21,25] name="bar1"
        right: Identifier[30,34] name="bar2"
    body: BlockStatement[36,43]
      body: BreakStatement[37,42]
```

## prints {"mode":"beautify"}: code

```
while (void foo ?? bar1 !== bar2) {
  break;
}
```

## prints {"mode":"minify"}: code

```
while(void foo??bar1!==bar2){break}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
foo,bar1,bar2;
```

## prints {"mode":"copy"}: code

```
while((void foo) ?? (bar1 !== bar2)){break}

```
