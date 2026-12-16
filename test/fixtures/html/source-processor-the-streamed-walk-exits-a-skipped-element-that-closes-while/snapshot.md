## tokenizes: tokens

```
length 6186947, sha256 69458b05c24aeba8
open[0,5|1,4] open[5,14|6,13] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
e[600010,600014|600012,600013] close[600014,600024|600016,600023] close[600024,600030|600026,600029] open[600030,600033|600031,600032] text[600033,600038] close[600038,600042|600040,600041] end=600042
```

## parses: tree

```
length 13866601, sha256 c94f411273057544
Document[0,600042]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,600030] name="div" name
…
="x"
      childNodes[1]: Element[600030,600042] name="p" name[600031,600032] content[600033,600038] startTag[600030,600033] endTag[600038,600042]
        childNodes: Text[600033,600038] value="after"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 800049, sha256 96f28169d7486ad1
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
length 440038, sha256 e23e24ee414156fa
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
length 600042, sha256 1de524437efcad4f
<div><section><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
/b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></section></div><p>after</p>
```
