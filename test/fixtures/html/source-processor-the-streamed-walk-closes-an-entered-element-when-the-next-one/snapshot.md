## tokenizes: tokens

```
length 2590760, sha256 c90fefe3b58e0dd7
open[0,3|1,2] open[3,9|4,8] text[9,10] close[10,17|12,16] open[17,23|18,22] text[23,24] close[24,31|26,30] open[31,37|32,36] text[37,38] close[38,45|40,44] open[45,51|46,50] text[51,52] close[52,59|54
…
984,419988] open[419989,419995|419990,419994] text[419995,419996] close[419996,420003|419998,420002] open[420003,420008|420004,420007] text[420008,420009] close[420009,420015|420011,420014] end=420015
```

## parses: tree

```
length 5984091, sha256 9d29ed3a27c2ab63
Document[0,420015]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,420003] name="p" name[1
…
ue="x"
      childNodes[1]: Element[420003,420015] name="div" name[420004,420007] content[420008,420009] startTag[420003,420008] endTag[420009,420015]
        childNodes: Text[420008,420009] value="y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 510020, sha256 77cc072924967650
<p
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x
…
span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span
  ><span>x</span></p
><div>y</div>
```

## prints {"mode":"minify"}: code

```
length 420015, sha256 bf8f203ba14a3cbe
<p><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><
…
/span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><div>y</div>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"closed"}}: check

```
length 210091, sha256 dd3ecd0184d455a8
{"asserted":[30000,["-p","+div","-div","-body","-html"],"head","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","spa
…
an","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","span","p","div","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"closed"}}: visits

```
length 360051, sha256 0572a5e674c7d5db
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
length 420015, sha256 bf8f203ba14a3cbe
<p><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><
…
/span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><span>x</span><div>y</div>
```
