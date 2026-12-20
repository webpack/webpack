## tokenizes: tokens

```
regexp[0,16|1,14|15,16]=/(?ims:^[a-z])/u ;[16,17] regexp[18,48|19,43|44,48]=/(?-ims:^[a-z].)(^[a-z].)/uims ;[48,49] regexp[50,68|51,67]=/(?ims:^[a-z].1$)/ ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/(?ims:^[a-z])/u"
  body[1]: ExpressionStatement[18,49]
    expression: Literal[18,48] raw="/(?-ims:^[a-z].)(^[a-z].)/uims"
  body[2]: ExpressionStatement[50,69]
    expression: Literal[50,68] raw="/(?ims:^[a-z].1$)/"
```

## prints {"mode":"beautify"}: code

```
/(?ims:^[a-z])/u;
/(?-ims:^[a-z].)(^[a-z].)/imsu;
/(?ims:^[a-z].1$)/;
```

## prints {"mode":"minify"}: code

```
/(?ims:^[a-z])/u;/(?-ims:^[a-z].)(^[a-z].)/imsu;/(?ims:^[a-z].1$)/;
```

## prints {"mode":"copy"}: code

```
/(?ims:^[a-z])/u;
/(?-ims:^[a-z].)(^[a-z].)/uims;
/(?ims:^[a-z].1$)/;

```
