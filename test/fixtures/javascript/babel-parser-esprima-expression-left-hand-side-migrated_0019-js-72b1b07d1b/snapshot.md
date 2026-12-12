## tokenizes: tokens

```
name[0,8] .[8,9] if[9,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: MemberExpression[0,11]
      object: Identifier[0,8] name="universe"
      property: Identifier[9,11] name="if"
```

## prints {"mode":"beautify"}: code

```
universe.if;
```

## prints {"mode":"copy"}: code

```
universe.if

```
