## tokenizes: tokens

```
length 3323063, sha256 4ee81ac9cb4ee1f2
open[0,3|1,2] close[3,7|5,6] open[7,10|8,9] close[10,14|12,13] open[14,17|15,16] close[17,21|19,20] open[21,24|22,23] close[24,28|26,27] open[28,31|29,30] close[31,35|33,34] open[35,38|36,37] close[38
…
86|349984,349985] open[349986,349989|349987,349988] close[349989,349993|349991,349992] open[349993,349996|349994,349995] close[349996,350000|349998,349999] open[350000,350010|350001,350009] end=350010
```

## parses: tree

```
Document[0,350010]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[350000,350010] name="frameset" name[350001,350009] content[350010,350010] startTag[350000,350010]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[350000,350010]:unexpected-start-tag warning[350010,350010]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset></frameset>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"detached"}}: check

```
length 200097, sha256 7b233a254325ed65
{"asserted":[50000,["-body","+frameset","-frameset","-html"],"head","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p",
…
p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","body","frameset","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"detached"}}: visits

```
length 300055, sha256 a0ffe33f8eee9523
+html
+head
-head
+body
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
…

+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
+p
-p
-body
+frameset
-frameset
-html
```

## prints {"mode":"copy"}: code

```
length 350010, sha256 bdfa893dc104256c
<p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p><
…
><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><p></p><frameset>
```
