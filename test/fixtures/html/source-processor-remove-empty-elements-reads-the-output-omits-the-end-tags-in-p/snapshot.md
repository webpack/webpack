## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,8|5,7] close[8,12|10,11] text[12,13] open[13,18|14,17] text[18,19] close[19,25|21,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Element[4,8] name="hr" selfClosing name[5,7] content[8,8] startTag[4,8]
      childNodes[2]: Element[8,12] name="p" name[9,11] content[12,8] endTag[8,12]
      childNodes[3]: Text[12,13] value=" "
      childNodes[4]: Element[13,25] name="div" name[14,17] content[18,19] startTag[13,18] endTag[19,25]
        childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p>a</p><hr /><p></p> <div>x</div>
```

## prints {"mode":"minify"}: code

```
<p>a<hr><p></p> <div>x</div>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<p>a<hr><p></p> <div>x</div>
```

## prints {"mode":"copy"}: code

```
<p>a<hr></p> <div>x</div>
```
