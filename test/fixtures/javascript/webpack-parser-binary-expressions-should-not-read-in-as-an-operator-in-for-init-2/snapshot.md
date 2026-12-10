## tokenizes: tokens

```
name[0,1] =[2,3] string[4,7|5,6]="a" in[8,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,12] operator="in"
        left: Literal[4,7] value="a" raw="\"a\""
        right: Identifier[11,12] name="b"
```

## prints {"mode":"beautify"}: code

```
x = "a" in b;
```

## prints {"mode":"minify"}: code

```
x="a"in b;
```
