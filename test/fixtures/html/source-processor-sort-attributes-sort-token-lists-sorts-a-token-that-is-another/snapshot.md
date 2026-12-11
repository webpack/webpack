## tokenizes: tokens

```
attr[5,10|12,29|11,12|29,30]" open[0,31|1,4] text[31,32] close[32,38|34,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="div" name[1,4] content[31,32] startTag[0,31] endTag[32,38]
        attributes: Attribute[5,30] name="class" value="btn-sm btn btn-lg" name[5,10] value[12,29]
        childNodes: Text[31,32] value="x"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="btn-sm btn btn-lg">x</div>
```

## prints {"mode":"minify","sortTokenLists":true}: code

```
<div class="btn btn-lg btn-sm">x</div>
```
