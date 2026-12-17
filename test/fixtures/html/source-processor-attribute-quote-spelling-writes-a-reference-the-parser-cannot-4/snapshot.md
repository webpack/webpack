## tokenizes: tokens

```
attr[3,8|9,15] open[0,16|1,2] text[16,17] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[16,17] startTag[0,16] endTag[17,21]
        attributes: Attribute[3,15] name="title" value="a>b" name[3,8] value[9,15]
        childNodes: Text[16,17] value="t"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="a&gt;b">t</p>
```

## prints {"mode":"minify"}: code

```
<p title="a>b">t
```

## prints {"mode":"copy"}: code

```
<p title=a&gt;b>t</p>
```
