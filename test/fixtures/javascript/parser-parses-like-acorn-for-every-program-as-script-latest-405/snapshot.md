## tokenizes: tokens

```
name[0,6]="a" =[7,8] num[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,6] name="a"
      right: Literal[9,10] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a = 1;
```

## prints {"mode":"minify"}: code

```
a=1;
```

## prints {"mode":"copy"}: code

```
\u0061 = 1;
```
