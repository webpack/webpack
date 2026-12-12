## tokenizes: tokens

```
length 3421652, sha256 5c68e57884a3b6e1
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,33|28,32] open[33,36|34,35] text[36,37] close[37,41|39,40] open[41,44|42,43] text[44,45] close[45,49|47,48] open[49,52|50,51
…
[320045,320048|320046,320047] text[320048,320049] close[320049,320053|320051,320052] close[320053,320059|320055,320058] close[320059,320066|320061,320065] close[320066,320073|320068,320072] end=320073
```

## parses: tree

```
length 7823194, sha256 8951d1caf9df3636
Document[0,320073]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,320073] name="html" name[16,20] content[21,320066] startTag[15,21] endTag[320066,320073]
    childNodes[0]: El
…
59]
          childNodes: Element[320045,320053] name="p" name[320046,320047] content[320048,320049] startTag[320045,320048] endTag[320049,320053]
            childNodes: Text[320048,320049] value="y"
```

## parses: errors

```
warning[320038,320045]:end-tag-too-early-ignored
```

## prints {"mode":"beautify"}: code

```
length 320073, sha256 96bd2679462a0ebe
<!DOCTYPE html><html><body><form><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><div><p>y</p></div></form></body></html>
```

## prints {"mode":"minify"}: code

```
length 160063, sha256 95168ae033189734
<!doctype html><body><form><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<div><p>y</div></form></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divOnce"}}: check

```
{"asserted":[["+div"],["-div"],80009]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divOnce"}}: visits

```
length 240063, sha256 18115e70275b24a4
+html
+head
-head
+body
+form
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
p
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
+div
+p
-p
-div
-form
-body
-html
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divBalanced"}}: check

```
length 160063, sha256 2a6e52500ebd8925
{"asserted":[1,80009,"head","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p",
…
,"p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","div","form","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divBalanced"}}: visits

```
length 240063, sha256 18115e70275b24a4
+html
+head
-head
+body
+form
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
p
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
+div
+p
-p
-div
-form
-body
-html
```

## prints {"mode":"copy"}: code

```
length 320073, sha256 4d660748c585f1c7
<!DOCTYPE html><html><body><form><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><div></form><p>y</p></div></body></html>
```
