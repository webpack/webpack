## tokenizes: tokens

```
name[0,8] .[8,9] name[9,18] .[18,19] name[19,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: MemberExpression[0,23]
      object: MemberExpression[0,18]
        object: Identifier[0,8] name="Function"
        property: Identifier[9,18] name="prototype"
      property: Identifier[19,23] name="call"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Function.prototype.call;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Function.prototype.call;
```
