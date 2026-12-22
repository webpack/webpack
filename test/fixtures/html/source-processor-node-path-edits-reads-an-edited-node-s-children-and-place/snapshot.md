## tokenizes: tokens

```
attr[5,7|8,9] open[0,10|1,4] open[10,13|11,12] text[13,14] close[14,18|16,17] close[18,24|20,23] comment[24,36|28,33|24,28]<!-- end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="div" name[1,4] content[10,18] startTag[0,10] endTag[18,24]
        attributes: Attribute[5,9] name="id" value="a" name[5,7] value[8,9]
        childNodes: Element[10,18] name="p" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
          childNodes: Text[13,14] value="x"
      childNodes[1]: Comment[24,36] value="outer"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="a"><p>x</p></div><!--outer-->
```

## prints {"mode":"minify"}: code

```
<div id=a><p>x</div>
```

## prints {"mode":"copy"}: code

```
<div id=a><p>x</p></div><!--outer-->
```
