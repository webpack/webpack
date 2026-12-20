## tokenizes: tokens

```
attr[3,7|8,10] open[0,11|1,2] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="a" name[1,2] content[11,12] startTag[0,11] endTag[12,16]
        attributes: Attribute[3,10] name="href" value="x/" name[3,7] value[8,10]
        childNodes: Text[11,12] value="t"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="x/">t</a>
```

## prints {"mode":"minify"}: code

```
<a href=x/>t</a>
```

## prints {"mode":"copy"}: code

```
<a href=x/>t</a>
```
