## tokenizes: tokens

```
text[0,41] open[41,45|42,44] text[45,60] close[60,65|62,64] text[65,66] end=66
```

## parses: tree

```
Document[0,66]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,41] value="---yaml\n  \ntitle: Hello\nslug: home\n\n---\n\n"
      childNodes[1]: Element[41,65] name="h1" name[42,44] content[45,60] startTag[41,45] endTag[60,65]
        childNodes: Text[45,60] value="\n  Hello world!"
      childNodes[2]: Text[65,66] value="\n"
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
---yaml
  
title: Hello
slug: home

---

<h1>
  Hello world!</h1>

```
