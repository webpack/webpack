## tokenizes: tokens

```
name[0,1] ;[1,2] string[2,7|3,6]="dev" ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[2,8]
    expression: Literal[2,7] value="dev" raw="\"dev\""
```

## prints {"mode":"beautify"}: code

```
x;
"dev";
```

## prints {"mode":"minify"}: code

```
x;"dev";
```

## prints {"mode":"copy"}: code

```
x;"dev";
```
