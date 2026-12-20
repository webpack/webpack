## tokenizes: tokens

```
attr[5,13|-1,-1] attr[14,16|17,18] attr[19,21|22,23] open[0,24|1,4] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="div" name[1,4] content[24,24] startTag[0,24] endTag[24,30]
        attributes[0]: Attribute[5,13] name="{{cond}}" name[5,13]
        attributes[1]: Attribute[14,18] name="id" value="a" name[14,16] value[17,18]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div {{cond}} id=a id=b></div>
```
