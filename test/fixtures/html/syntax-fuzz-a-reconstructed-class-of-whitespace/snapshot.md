## tokenizes: tokens

```
open[0,3|1,2] attr[6,11|13,14|12,13|14,15]' open[3,16|4,5] close[16,20|18,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,20] name="b" name[1,2] content[3,16] startTag[0,3] endTag[16,20]
        childNodes: Element[3,20] name="a" name[4,5] content[16,20] startTag[3,16]
          attributes: Attribute[6,15] name="class" value="\t" name[6,11] value[13,14]
      childNodes[1]: Element[0,0] name="a"
        attributes: Attribute[-1,-1] name="class" value="\t"
        childNodes: Text[20,21] value="0"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[16,20]:adoption-agency-1.3 warning[21,21]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><a class="	"></a></b><a class="	">0</a>
```

## prints {"mode":"minify"}: code

```
<b><a class></a></b><a class>0</a>
```

## prints {"mode":"copy"}: code

```
<b><a CLaSS='	'></b>0
```
