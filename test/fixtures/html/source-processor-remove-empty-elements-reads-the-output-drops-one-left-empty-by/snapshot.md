## tokenizes: tokens

```
open[0,5|1,4] comment[5,13|9,10|5,9]<!-- close[13,19|15,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="div" name[1,4] content[5,13] startTag[0,5] endTag[13,19]
        childNodes: Comment[5,13] value="c"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><!--c--></div>
```

## prints {"mode":"minify"}: code

```
<div></div>
```
