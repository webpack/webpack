## tokenizes: tokens

```
regexp[0,9|1,8]=/(?<=a)b/ ;[9,10] regexp[11,20|12,19]=/(?<n>x)/ ;[20,21] regexp[22,30|23,28|29,30]=/\p{L}/u ;[30,31] regexp[32,46|33,45]=/(?<\u{61}>.)/ end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/(?<=a)b/"
  body[1]: ExpressionStatement[11,21]
    expression: Literal[11,20] raw="/(?<n>x)/"
  body[2]: ExpressionStatement[22,31]
    expression: Literal[22,30] raw="/\\p{L}/u"
  body[3]: ExpressionStatement[32,46]
    expression: Literal[32,46] raw="/(?<\\u{61}>.)/"
```

## prints {"mode":"beautify"}: code

```
/(?<=a)b/;
/(?<n>x)/;
/\p{L}/u;
/(?<\u{61}>.)/;
```

## prints {"mode":"minify"}: code

```
/(?<=a)b/;/(?<n>x)/;/\p{L}/u;/(?<\u{61}>.)/;
```

## prints {"mode":"copy"}: code

```
/(?<=a)b/; /(?<n>x)/; /\p{L}/u; /(?<\u{61}>.)/
```
