## tokenizes: tokens

```
name[0,1] =[2,3] name[4,10]="a" +/-[11,12] num[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,14] operator="+"
        left: Identifier[4,10] name="a"
        right: Literal[13,14] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = a + 1;
```

## prints {"mode":"minify"}: code

```
x=a+1;
```

## prints {"mode":"copy"}: code

```
x = \u{61}
+ 1;

```
