## tokenizes: tokens

```
name[0,5] .[5,6] name[6,10] .[10,11] name[11,20] .[20,21] name[21,39] ([39,40] num[40,44] )[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: CallExpression[0,45]
      callee: MemberExpression[0,39]
        object: MemberExpression[0,20]
          object: MemberExpression[0,10]
            object: Identifier[0,5] name="earth"
            property: Identifier[6,10] name="asia"
          property: Identifier[11,20] name="Indonesia"
        property: Identifier[21,39] name="prepareForElection"
      arguments: Literal[40,44] value=2014 raw="2014"
```

## prints {"mode":"beautify"}: code

```
earth.asia.Indonesia.prepareForElection(2014);
```

## prints {"mode":"copy"}: code

```
earth.asia.Indonesia.prepareForElection(2014)

```
