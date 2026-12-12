## tokenizes: tokens

```
length 3421633, sha256 2a7c3404fc1d6517
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,31] close[31,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] open[43,46|44,45] text[46,47] clos
…
[320045,320048|320046,320047] text[320048,320049] close[320049,320053|320051,320052] close[320053,320059|320055,320058] close[320059,320066|320061,320065] close[320066,320073|320068,320072] end=320073
```

## parses: tree

```
length 7663180, sha256 94ac2d0b2b5b0eb5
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
length 320073, sha256 9379222f28464f92
<!DOCTYPE html><html><body><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x<
…
p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><form><div><p>y</p></div></form></body></html>
```

## prints {"mode":"minify"}: code

```
length 160063, sha256 3dab8670811552ac
<!doctype html><body><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<form><div><p>y</div></form></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"fromForm"}}: check

```
{"asserted":[["+form","+div","+p","-p","-div","-form","-body","-html"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"fromForm"}}: visits

```
length 240063, sha256 19136e64c567e347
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
+form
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
length 320073, sha256 0acf5d491fdfc84b
<!DOCTYPE html><html><body><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x<
…
p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><form><div></form><p>y</p></div></body></html>
```
