## tokenizes: tokens

```
attr[3,4|6,9|5,6|9,10]' open[0,11|1,2] open[11,14|12,13] text[14,15] close[15,19|17,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="b" name[1,2] content[11,11] startTag[0,11]
        attributes: Attribute[3,10] name="a" value="x\"y" name[3,4] value[6,9]
      childNodes[1]: Element[11,19] name="p" name[12,13] content[14,19] startTag[11,14]
        childNodes: Element[0,19] name="b"
          attributes: Attribute[-1,-1] name="a" value="x\"y"
          childNodes: Text[14,15] value="t"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[15,19]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<b a='x"y'></b><p><b a="x&quot;y">t</b></p>
```

## prints {"mode":"minify"}: code

```
<b a='x"y'></b><p><b a='x"y'>t</b>
```

## prints {"mode":"copy"}: code

```
<b a='x"y'><p>t</b>
```
