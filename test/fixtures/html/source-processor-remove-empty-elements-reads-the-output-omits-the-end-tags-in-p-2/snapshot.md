## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,8|5,7] open[8,11|9,10] close[11,15|13,14] text[15,16] open[16,21|17,20] text[21,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Element[4,8] name="hr" selfClosing name[5,7] content[8,8] startTag[4,8]
      childNodes[2]: Element[8,15] name="p" name[9,10] content[11,11] startTag[8,11] endTag[11,15]
      childNodes[3]: Text[15,16] value=" "
      childNodes[4]: Element[16,28] name="div" name[17,20] content[21,22] startTag[16,21] endTag[22,28]
        childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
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
<p>a<hr><p></p> <div>x</div>
```
