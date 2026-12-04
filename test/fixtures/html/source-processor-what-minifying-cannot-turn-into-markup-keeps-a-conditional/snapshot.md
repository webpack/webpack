## tokenizes: tokens

```
comment[0,67|4,64|0,4]<!-- end=67
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,67] value="[if IE]><p title=\"--&gt;&lt;b&gt;x&lt;/b&gt;\">x</p><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[67,67]:expected-doctype-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><p title="--&gt;&lt;b&gt;x&lt;/b&gt;">x</p><![endif]-->
```

## prints {"print":"htmlMinify","minifyConditionalComments":true}: code

```
<!--[if IE]><p title="--&gt;&lt;b&gt;x&lt;/b&gt;">x</p><![endif]-->
```
