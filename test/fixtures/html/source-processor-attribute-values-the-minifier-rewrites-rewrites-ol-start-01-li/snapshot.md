## tokenizes: tokens

```
attr[4,9|11,14|10,11|14,15]' open[0,16|1,3] attr[20,25|27,29|26,27|29,30]' open[16,31|17,19] text[31,32] close[32,37|34,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="ol" name[1,3] content[16,32] startTag[0,16] endTag[32,37]
        attributes: Attribute[4,15] name="start" value="-01" name[4,9] value[11,14]
        childNodes: Element[16,32] name="li" name[17,19] content[31,32] startTag[16,31]
          attributes: Attribute[20,30] name="value" value=" 3" name[20,25] value[27,29]
          childNodes: Text[31,32] value="a"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ol start='-01'><li value=' 3'>a</li></ol>
```

## prints {"mode":"minify"}: code

```
<ol start=-1><li value=3>a</ol>
```

## prints {"mode":"copy"}: code

```
<ol start='-01'><li value=' 3'>a</ol>
```
