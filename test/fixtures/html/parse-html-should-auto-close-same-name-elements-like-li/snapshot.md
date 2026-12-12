## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,11] open[11,15|12,14] text[15,18] close[18,23|20,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="ul" name[1,3] content[4,18] startTag[0,4] endTag[18,23]
        childNodes[0]: Element[4,11] name="li" name[5,7] content[8,11] startTag[4,8]
          childNodes: Text[8,11] value="one"
        childNodes[1]: Element[11,18] name="li" name[12,14] content[15,18] startTag[11,15]
          childNodes: Text[15,18] value="two"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>one</li><li>two</li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li>one<li>two</ul>
```

## prints {"mode":"copy"}: code

```
<ul><li>one<li>two</ul>
```
