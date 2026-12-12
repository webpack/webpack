## tokenizes: tokens

```
name[0,7]="T‌" =[8,9] [[10,11] ][11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,7] name="T‌"
      right: ArrayExpression[10,12]
```

## prints {"mode":"beautify"}: code

```
T‌ = [];
```

## prints {"mode":"minify"}: code

```
T‌=[];
```

## prints {"mode":"copy"}: code

```
T\u200C = []

```
