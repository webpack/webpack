## tokenizes: tokens

```
attr[5,10|12,17|11,12|17,18]" open[0,19|1,4] text[19,20] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[19,20] startTag[0,19] endTag[20,26]
        attributes: Attribute[5,18] name="class" value="a \n b" name[5,10] value[12,17]
        childNodes: Text[19,20] value="x"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="a 
 b">x</div>
```

## prints {"mode":"minify"}: code

```
<div class="a b">x</div>
```
