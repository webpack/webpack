## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] [[16,17] name[17,18] ][18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: MemberExpression[0,19] computed
      object: MemberExpression[0,16]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,16] name="prototype"
      property: Identifier[17,18] name="k"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Object.prototype[k];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.prototype[k];
```
