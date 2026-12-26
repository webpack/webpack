## tokenizes: tokens

```
length 6186843, sha256 b07384ca6d2819f3
open[0,5|1,4] open[5,14|6,13] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
00,600001] open[600002,600005|600003,600004] text[600005,600006] close[600006,600010|600008,600009] close[600010,600014|600012,600013] comment[600014,700021|600018,700018|600014,600018]<!-- end=700021
```

## parses: tree

```
length 13966419, sha256 afaf6e32f9611ad6
Document[0,700021]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,700021] name="div" name[1,
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[700021,700021]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
length 900049, sha256 22c64cde893fb3c1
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
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--></section
  ></div
>
```

## prints {"mode":"minify"}: code

```
length 440030, sha256 9213f174b3df738d
<div><section><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b
…
<b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></section></div>
```

## prints {"visit":{"fixture":"walk"}}: visits

```
+html
+head
-head
+body
+div
-div
-body
-html
```

## prints {"mode":"copy"}: code

```
length 700021, sha256 796baca82124db3a
<div><section><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-->
```
