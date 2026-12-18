## tokenizes: tokens

```
comment[0,11|2,11|0,2]// name[12,19] .[19,20] name[20,21] =[22,23] [[24,25] ][25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[12,27]
    expression: AssignmentExpression[12,26] operator="="
      left: MemberExpression[12,21]
        object: Identifier[12,19] name="exports"
        property: Identifier[20,21] name="e"
      right: ArrayExpression[24,26]
```

## prints {"mode":"beautify"}: code

```
exports.e = [];
```

## prints {"mode":"minify"}: code

```
exports.e=[];
```

## prints {"mode":"copy"}: code

```
// it runs.
exports.e = [];

```
