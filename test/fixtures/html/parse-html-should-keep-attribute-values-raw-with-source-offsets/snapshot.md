## tokenizes: tokens

```
attr[3,7|9,18|8,9|18,19]" attr[20,25|27,31|26,27|31,32]" open[0,33|1,2] text[33,38] close[38,42|40,41] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="a" name[1,2] content[33,38] startTag[0,33] endTag[38,42]
        attributes[0]: Attribute[3,19] name="href" value="test.html" name[3,7] value[9,18]
        attributes[1]: Attribute[20,32] name="class" value="link" name[20,25] value[27,31]
        childNodes: Text[33,38] value="click"
```

## parses: errors

```
warning[0,33]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="test.html" class="link">click</a>
```

## prints {"mode":"minify"}: code

```
<a href=test.html class=link>click</a>
```
