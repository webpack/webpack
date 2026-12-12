## tokenizes: tokens

```
attr[10,22|24,33|23,24|33,34]' attr[39,51|53,62|52,53|62,63]" attr[68,80|82,102|81,82|102,103]' open[0,105|1,4] close[105,111|107,110] text[111,112] end=112
```

## parses: tree

```
Document[0,112]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,111] name="div" name[1,4] content[105,105] startTag[0,105] endTag[105,111]
        attributes: Attribute[10,34] name="smart-quotes" value="123 \" 456" name[10,22] value[24,33]
      childNodes[1]: Text[111,112] value="\n"
```

## parses: errors

```
warning[0,105]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  smart-quotes='123 " 456' smart-quotes="123 ' 456"
  smart-quotes='123 &apos;&quot; 456'
></div>

```

## prints {"mode":"minify"}: code

```
<div smart-quotes='123 " 456'></div>

```

## prints {"mode":"copy"}: code

```
<div 
    smart-quotes='123 " 456'
    smart-quotes="123 ' 456"
    smart-quotes='123 &apos;&quot; 456'
></div>

```
