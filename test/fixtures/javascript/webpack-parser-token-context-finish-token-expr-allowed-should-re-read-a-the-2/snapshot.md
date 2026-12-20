## tokenizes: tokens

```
name[0,1] {[2,3] }[3,4] _=[5,7] name[7,8] /[8,9] name[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
  body[1]: BlockStatement[2,4]
  body[2]: ExpressionStatement[5,10]
    expression: Literal[5,10] raw="/=a/g"
```

## prints {"mode":"beautify"}: code

```
x;
{}
/=a/g;
```

## prints {"mode":"minify"}: code

```
x;{}/=a/g;
```

## prints {"mode":"copy"}: code

```
x
{} /=a/g
```
