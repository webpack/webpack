## tokenizes: tokens

```
name[0,1] {[2,3] }[3,4] /[5,6] name[6,7] /[7,8] name[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
  body[1]: BlockStatement[2,4]
  body[2]: ExpressionStatement[5,9]
    expression: Literal[5,9] raw="/a/g"
```

## prints {"mode":"beautify"}: code

```
x;
{}
/a/g;
```

## prints {"mode":"minify"}: code

```
x;{}/a/g;
```

## prints {"mode":"copy"}: code

```
x
{} /a/g
```
