## tokenizes: tokens

```
attr[7,12|14,15|13,14|15,16]" attr[20,22|23,24] open[0,26|1,4] open[26,29|27,28] text[29,30] close[30,34|32,33] close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="div" name[1,4] content[26,34] startTag[0,26] endTag[34,40]
        attributes[0]: Attribute[7,16] name="class" value="x" name[7,12] value[14,15]
        attributes[1]: Attribute[20,24] name="id" value="y" name[20,22] value[23,24]
        childNodes: Element[26,34] name="p" name[27,28] content[29,30] startTag[26,29] endTag[30,34]
          childNodes: Text[29,30] value="z"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="x" id="y"><p>z</p></div>
```

## prints {"mode":"minify"}: code

```
<div class=x id=y><p>z</div>
```

## prints {"mode":"copy"}: code

```
<div   class="x"    id=y ><p>z</p></div>
```
