## tokenizes: tokens

```
name[0,1] .[1,2] class[2,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: MemberExpression[0,7]
      object: Identifier[0,1] name="a"
      property: Identifier[2,7] name="class"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a.class;
```
