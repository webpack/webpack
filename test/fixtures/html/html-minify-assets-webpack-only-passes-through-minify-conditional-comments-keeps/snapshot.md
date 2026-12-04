## tokenizes: tokens

```
open[0,7|1,6] comment[7,50|11,47|7,11]<!-- close[50,58|52,57] end=58
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="table" name[1,6] content[7,50] startTag[0,7] endTag[50,58]
        childNodes: Comment[7,50] value="[if IE]><tr><td>a</td></tr><![endif]"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<table><!--[if IE]><tr><td>a</td></tr><![endif]--></table>
```

## prints {"print":"htmlMinify","minifyConditionalComments":true}: code

```
<table><!--[if IE]><tr><td>a</td></tr><![endif]--></table>
```
