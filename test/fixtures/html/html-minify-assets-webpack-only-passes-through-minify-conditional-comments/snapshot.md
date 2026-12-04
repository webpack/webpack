## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] comment[8,31|12,28|8,12]<!-- comment[31,45|35,42|31,35]<!-- end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Comment[8,31] value="[if IE]> no end "
      childNodes[2]: Comment[31,45] value=" plain "
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<p>a</p><!--[if IE]> no end -->
```

## prints {"print":"htmlMinify","minifyConditionalComments":true}: code

```
<p>a</p><!--[if IE]> no end -->
```
