## tokenizes: tokens

```
comment[0,13|4,10|0,4]<!-- open[13,16|14,15] text[16,17] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,13] value="@cc_on"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[13,21] name="p" name[14,15] content[16,17] startTag[13,16] endTag[17,21]
        childNodes: Text[16,17] value="a"
```

## parses: errors

```
warning[13,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>a
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"cc_on"}: code

```
<!--@cc_on--><p>a
```

## prints {"print":"htmlMinify","minimizer":{"extractComments":true,"asset":"a.html"},"comments":"cc_on"}: minimizer

```
{}
```
