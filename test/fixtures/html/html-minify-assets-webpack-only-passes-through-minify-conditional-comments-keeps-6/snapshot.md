## tokenizes: tokens

```
comment[0,41|4,38|0,4]<!-- end=41
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,41] value="[if IE]><html class=\"ie\"><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[41,41]:expected-doctype-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><html class="ie"><![endif]-->
```

## prints {"print":"htmlMinify","minifyConditionalComments":true}: code

```
<!--[if IE]><html class="ie"><![endif]-->
```
