## tokenizes: tokens

```
attr[3,18|20,35|19,20|35,36]" open[0,37|1,2] text[37,38] close[38,42|40,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="p" name[1,2] content[37,38] startTag[0,37] endTag[38,42]
        attributes: Attribute[3,36] name="contenteditable" value="contenteditable" name[3,18] value[20,35]
        childNodes: Text[37,38] value="x"
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p contenteditable="contenteditable">x</p>
```

## prints {"mode":"minify"}: code

```
<p contenteditable=contenteditable>x
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":"all"}}: code

```
<p contenteditable=contenteditable>x
```
