## tokenizes: tokens

```
length 3480760, sha256 692562276e97bf08
open[0,3|1,2] open[3,9|4,8] text[9,10] close[10,17|12,16] open[17,23|18,22] text[23,24] close[24,31|26,30] open[31,37|32,36] text[37,38] close[38,45|40,44] open[45,51|46,50] text[51,52] close[52,59|54
…
984,559988] open[559989,559995|559990,559994] text[559995,559996] close[559996,560003|559998,560002] open[560003,560008|560004,560007] text[560008,560009] close[560009,560015|560011,560014] end=560015
```

## parses: tree

```
length 8014091, sha256 ee319fa9ab8160c5
Document[0,560015]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,560003] name="p" name[1
…
ue="x"
      childNodes[1]: Element[560003,560015] name="div" name[560004,560007] content[560008,560009] startTag[560003,560008] endTag[560009,560015]
        childNodes: Text[560008,560009] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 560019, sha256 6292f98b96dd4dea
<p><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><
…
n><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span></p><div>y</div>
```

## prints {"mode":"minify"}: code

```
length 560015, sha256 3bc585304b2f177a
<p><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><
…
/span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><div>y</div>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"closed"}}: check

```
length 280091, sha256 9dc4fa67ce12d303
{"asserted":[40000,["-p","+div","-div","-body","-html"],"head","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","spa
…
an","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","p","div","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"closed"}}: visits

```
length 480051, sha256 19cfe8be9d292ea6
+html
+head
-head
+body
+p
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
…
n
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
+span
-span
-p
+div
-div
-body
-html
```

## prints {"mode":"copy"}: code

```
length 560015, sha256 3bc585304b2f177a
<p><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><
…
/span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><div>y</div>
```
