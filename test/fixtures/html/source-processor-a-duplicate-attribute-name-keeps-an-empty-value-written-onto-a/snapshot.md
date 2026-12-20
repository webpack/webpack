## tokenizes: tokens

```
attr[3,4|6,6|5,6|6,7]" open[0,8|1,2] text[8,9] close[9,13|11,12] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="p" name[1,2] content[8,9] startTag[0,8] endTag[9,13]
        attributes: Attribute[3,7] name="a" name[3,4] value[6,6]
        childNodes: Text[8,9] value="t"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="">t</p>
```

## prints {"mode":"minify"}: code

```
<p a>t
```
