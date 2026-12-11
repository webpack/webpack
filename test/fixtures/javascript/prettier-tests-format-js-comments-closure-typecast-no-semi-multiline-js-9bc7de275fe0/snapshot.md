## tokenizes: tokens

```
comment[0,34|2,32|0,2]/* ([35,36] name[36,39] )[39,40] .[40,41] name[41,44] .[44,45] name[45,52] ([52,53] name[53,60] )[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: ExpressionStatement[35,61]
    expression: CallExpression[35,61]
      callee: MemberExpression[35,52]
        object: MemberExpression[35,44]
          object: Identifier[36,39] name="foo"
          property: Identifier[41,44] name="bar"
        property: Identifier[45,52] name="forEach"
      arguments: Identifier[53,60] name="doStuff"
```

## prints {"mode":"beautify"}: code

```
foo.bar.forEach(doStuff);
```

## prints {"mode":"copy"}: code

```
/**
@type {{
  bar: string[]
}}
*/ (foo).bar.forEach(doStuff)

```
