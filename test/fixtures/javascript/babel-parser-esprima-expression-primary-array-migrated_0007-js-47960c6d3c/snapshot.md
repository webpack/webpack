## tokenizes: tokens

```
name[0,3] =[4,5] [[6,7] ][7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,3] name="日本語"
      right: ArrayExpression[6,8]
```

## prints {"mode":"beautify"}: code

```
日本語 = [];
```

## prints {"mode":"minify"}: code

```
日本語=[];
```

## prints {"mode":"copy"}: code

```
日本語 = []
```
