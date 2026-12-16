## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] text[8,9] open[9,14|10,13] text[14,16] close[16,22|18,21] open[22,25|23,24] text[25,32] close[32,36|34,35] text[36,37] open[37,47|38,46] text[47,49] close[49,60|51,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Text[8,9] value="\n"
      childNodes[2]: Element[9,22] name="pre" name[10,13] content[14,16] startTag[9,14] endTag[16,22]
        childNodes: Text[14,16] value="x"
      childNodes[3]: Element[22,36] name="p" name[23,24] content[25,32] startTag[22,25] endTag[32,36]
        childNodes: Text[25,32] value=" é&"
      childNodes[4]: Text[36,37] value="b"
      childNodes[5]: Element[37,60] name="textarea" name[38,46] content[47,49] startTag[37,47] endTag[49,60]
        childNodes: Text[47,49] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a</p>
<pre>
x</pre><p> é&amp;</p>b<textarea>

</textarea>
```

## prints {"mode":"minify"}: code

```
<p>a</p>
<pre>x</pre><p> é&</p>b<textarea>

</textarea>
```

## prints {"skip":{"text":true},"visit":true}: visits

```
Document[0,60] Element(html)[0,0] Element(head)[0,0] /Element Element(body)[0,0] Element(p)[0,8] /Element Element(pre)[9,22] /Element Element(p)[22,36] /Element Element(textarea)[37,60] /Element /Element /Element /Document
```

## prints {"mode":"copy"}: code

```
<p>a</p>
<pre>
x</pre><p> é&amp;</p>b<textarea>

</textarea>
```
