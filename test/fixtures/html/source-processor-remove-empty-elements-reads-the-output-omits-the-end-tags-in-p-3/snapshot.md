## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,8|5,7] close[8,12|10,11] open[12,17|13,16] text[17,18] close[18,24|20,23] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Element[4,8] name="hr" selfClosing name[5,7] content[8,8] startTag[4,8]
      childNodes[2]: Element[8,12] name="p" name[9,11] content[12,8] endTag[8,12]
      childNodes[3]: Element[12,24] name="div" name[13,16] content[17,18] startTag[12,17] endTag[18,24]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p>a</p><hr /><p></p><div>x</div>
```

## prints {"mode":"minify"}: code

```
<p>a<hr><p><div>x</div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<p>a<hr><p><div>x</div>
```

## prints {"mode":"copy"}: code

```
<p>a<hr></p><div>x</div>
```
