## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]" open[0,17|1,2] open[17,20|18,19] close[20,24|22,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="u" name[1,2] content[17,17] startTag[0,17]
        attributes: Attribute[3,16] name="inert" value="INERT" name[3,8] value[10,15]
      childNodes[1]: Element[17,24] name="p" name[18,19] content[20,24] startTag[17,20]
        childNodes: Element[0,24] name="u"
          attributes: Attribute[-1,-1] name="inert" value="INERT"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag warning[20,24]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<u inert="INERT"></u><p><u inert="INERT"></u></p>
```

## prints {"mode":"minify"}: code

```
<u inert></u><p><u inert></u>
```

## prints {"mode":"copy"}: code

```
<u inert="INERT"><p></u>
```
