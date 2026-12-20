## tokenizes: tokens

```
name[0,7]="ab" =[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,7] name="ab"
      right: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
ab = 1;
```

## prints {"mode":"minify"}: code

```
ab=1;
```

## prints {"mode":"copy"}: code

```
a\u{62} = 1;
```
