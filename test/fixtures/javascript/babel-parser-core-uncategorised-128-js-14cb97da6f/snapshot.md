## tokenizes: tokens

```
name[0,8] .[8,9] if[9,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: MemberExpression[0,11]
      object: Identifier[0,8] name="universe"
      property: Identifier[9,11] name="if"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
universe.if;
```
