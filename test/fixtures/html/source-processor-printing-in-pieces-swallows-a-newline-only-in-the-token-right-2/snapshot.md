## tokenizes: tokens

```
open[0,5|1,4] open[5,14|6,13] comment[14,22|18,19|14,18]<!-- text[22,27] close[27,37|29,36] close[37,43|39,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="div" name[1,4] content[5,37] startTag[0,5] endTag[37,43]
        childNodes: Element[5,37] name="listing" name[6,13] content[14,27] startTag[5,14] endTag[27,37]
          childNodes[0]: Comment[14,22] value="c"
          childNodes[1]: Text[22,27] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><listing><!--c-->
keep</listing></div>
```

## prints {"mode":"minify"}: code

```
<div><listing>

keep</listing></div>
```
