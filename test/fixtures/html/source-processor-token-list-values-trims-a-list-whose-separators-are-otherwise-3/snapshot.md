## tokenizes: tokens

```
attr[5,10|12,15|11,12|15,16]" open[0,17|1,4] text[17,18] close[18,24|20,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="div" name[1,4] content[17,18] startTag[0,17] endTag[18,24]
        attributes: Attribute[5,16] name="class" value="ab " name[5,10] value[12,15]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="ab">x</div>
```

## prints {"mode":"minify"}: code

```
<div class=ab>x</div>
```

## prints {"mode":"copy"}: code

```
<div class="ab ">x</div>
```
