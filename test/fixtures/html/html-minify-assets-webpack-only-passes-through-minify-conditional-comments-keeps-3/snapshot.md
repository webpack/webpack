## tokenizes: tokens

```
comment[0,40|4,37|0,4]<!-- open[40,43|41,42] text[43,44] close[44,48|46,47] comment[48,78|52,75|48,52]<!-- end=78
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,40] value="[if IE]><div class=\"ie\"><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[40,48] name="p" name[41,42] content[43,44] startTag[40,43] endTag[44,48]
        childNodes: Text[43,44] value="x"
      childNodes[1]: Comment[48,78] value="[if IE]></div><![endif]"
```

## parses: errors

```
warning[40,43]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><div class="ie"><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
```

## prints {"print":"htmlMinify","minifyConditionalComments":true}: code

```
<!--[if IE]><div class="ie"><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
```
