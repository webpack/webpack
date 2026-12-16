## tokenizes: tokens

```
name[0,1] =[1,2] num[2,3] ;[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: AssignmentExpression[0,3] operator="="
      left: Identifier[0,1] name="i"
      right: Literal[2,3] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
i = 9;
```

## prints {"mode":"minify"}: code

```
i=9;
```

## prints {"mode":"minify","module":false,"compress":{},"mangle":false}: code

```
i=9;
```

## prints {"mode":"copy"}: code

```
i=9;

```
