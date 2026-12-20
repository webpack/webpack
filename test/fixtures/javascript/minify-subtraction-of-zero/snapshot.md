## tokenizes: tokens

```
name[0,1] +/-[1,2] num[2,3] ;[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: BinaryExpression[0,3] operator="-"
      left: Identifier[0,1] name="a"
      right: Literal[2,3] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
a - 0;
```

## prints {"mode":"minify"}: code

```
a-0;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a-0;
```

## prints {"mode":"copy"}: code

```
a-0;

```
