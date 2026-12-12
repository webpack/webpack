## tokenizes: tokens

```
text[0,37] open[37,41|38,40] text[41,56] close[56,61|58,60] text[61,62] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,37] value="+++\n  \ntitle: Hello\nslug: home\n\n+++\n\n"
      childNodes[1]: Element[37,61] name="h1" name[38,40] content[41,56] startTag[37,41] endTag[56,61]
        childNodes: Text[41,56] value="\n  Hello world!"
      childNodes[2]: Text[61,62] value="\n"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
+++
  
title: Hello
slug: home

+++

<h1>
  Hello world!</h1>

```
