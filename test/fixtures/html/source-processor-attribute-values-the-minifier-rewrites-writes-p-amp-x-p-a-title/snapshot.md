## tokenizes: tokens

```
open[0,3|1,2] text[3,11] close[11,15|13,14] attr[18,23|25,33|24,25|33,34]' open[15,35|16,17] text[35,36] close[36,40|38,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes: Text[3,11] value="&#;x"
      childNodes[1]: Element[15,40] name="a" name[16,17] content[35,36] startTag[15,35] endTag[36,40]
        attributes: Attribute[18,34] name="title" value="&#;x" name[18,23] value[25,33]
        childNodes: Text[35,36] value="t"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>&amp;#;x</p><a title="&amp;#;x">t</a>
```

## prints {"mode":"minify"}: code

```
<p>&#;x</p><a title=&#;x>t</a>
```

## prints {"mode":"copy"}: code

```
<p>&amp;#;x</p><a title='&amp;#;x'>t</a>
```
