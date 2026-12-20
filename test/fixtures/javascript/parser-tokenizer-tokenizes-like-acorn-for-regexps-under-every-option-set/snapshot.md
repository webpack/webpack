## tokenizes: tokens

```
regexp[0,4|1,2|3,4]=/a/g ;[4,5] regexp[6,11|7,10]=/[/]/ ;[11,12] regexp[13,17|14,16]=/\// ;[17,18] regexp[19,26|20,25]=/[\]/]/ ;[26,27] regexp[28,32|29,30|31,32]=/a/i end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: Literal[0,4] raw="/a/g"
  body[1]: ExpressionStatement[6,12]
    expression: Literal[6,11] raw="/[/]/"
  body[2]: ExpressionStatement[13,18]
    expression: Literal[13,17] raw="/\\//"
  body[3]: ExpressionStatement[19,27]
    expression: Literal[19,26] raw="/[\\]/]/"
  body[4]: ExpressionStatement[28,32]
    expression: Literal[28,32] raw="/a/i"
```

## prints {"mode":"beautify"}: code

```
/a/g;
/[/]/;
/\//;
/[\]/]/;
/a/i;
```

## prints {"mode":"minify"}: code

```
/a/g;/[/]/;/\//;/[\]/]/;/a/i;
```

## prints {"mode":"copy"}: code

```
/a/g; /[/]/; /\//; /[\]/]/; /a/i
```
