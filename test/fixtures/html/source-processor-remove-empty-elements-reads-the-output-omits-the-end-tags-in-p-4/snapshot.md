## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,8|5,7] open[8,11|9,10] open[11,16|12,15] text[16,17] close[17,23|19,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] content[3,4] startTag[0,3]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Element[4,8] name="hr" selfClosing name[5,7] content[8,8] startTag[4,8]
      childNodes[2]: Element[8,11] name="p" name[9,10] content[11,11] startTag[8,11]
      childNodes[3]: Element[11,23] name="div" name[12,15] content[16,17] startTag[11,16] endTag[17,23]
        childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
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
<p>a<hr><p><div>x</div>
```
