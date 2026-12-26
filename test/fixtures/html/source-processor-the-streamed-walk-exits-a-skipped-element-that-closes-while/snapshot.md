## tokenizes: tokens

```
length 3026947, sha256 6ab0875e6c25bcbe
open[0,5|1,4] open[5,14|6,13] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
e[300010,300014|300012,300013] close[300014,300024|300016,300023] close[300024,300030|300026,300029] open[300030,300033|300031,300032] text[300033,300038] close[300038,300042|300040,300041] end=300042
```

## parses: tree

```
length 6846601, sha256 ea38f5d3be120134
Document[0,300042]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,300030] name="div" name
…
="x"
      childNodes[1]: Element[300030,300042] name="p" name[300031,300032] content[300033,300038] startTag[300030,300033] endTag[300038,300042]
        childNodes: Text[300033,300038] value="after"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 400049, sha256 f032a14e67cec0c2
<div
  ><section
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
   
…
</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p></section
  ></div
><p>after</p>
```

## prints {"mode":"minify"}: code

```
length 220038, sha256 3a79fc626128763c
<div><section><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b
…
<p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></section></div><p>after
```

## prints {"visit":{"fixture":"walk"}}: visits

```
+html
+head
-head
+body
+div
-div
+p
-p
-body
-html
```

## prints {"mode":"copy"}: code

```
length 300042, sha256 b985dd42ac9195b5
<div><section><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
/b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></section></div><p>after</p>
```
