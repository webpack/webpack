## tokenizes: tokens

```
warning[6,7]:unexpected-solidus-in-tag warning[7,8]:unexpected-solidus-in-tag attr[8,12|-1,-1] attr[13,20|-1,-1] open[0,22|1,4] close[22,28|24,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="div" name[1,4] content[22,22] startTag[0,22] endTag[22,28]
        attributes[0]: Attribute[8,12] name="line" name[8,12]
        attributes[1]: Attribute[13,20] name="comment" name[13,20]
      childNodes[1]: Text[28,29] value="\n"
```

## parses: errors

```
warning[6,7]:unexpected-solidus-in-tag warning[7,8]:unexpected-solidus-in-tag warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div // line comment
></div>

```

## prints {"mode":"minify"}: code

```
<div line comment></div>

```
