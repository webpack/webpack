## tokenizes: tokens

```
length 2531633, sha256 05ec13752a561896
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,31] close[31,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] open[43,46|44,45] text[46,47] clos
…
[240045,240048|240046,240047] text[240048,240049] close[240049,240053|240051,240052] close[240053,240059|240055,240058] close[240059,240066|240061,240065] close[240066,240073|240068,240072] end=240073
```

## parses: tree

```
length 5703180, sha256 82422f55cc07b2be
Document[0,240073]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,240073] name="html" name[16,20] content[21,240066] startTag[15,21] endTag[240066,240073]
    childNodes[0]: El
…
59]
          childNodes: Element[240045,240053] name="p" name[240046,240047] content[240048,240049] startTag[240045,240048] endTag[240049,240053]
            childNodes: Text[240048,240049] value="y"
```

## parses: errors

```
warning[240038,240045]:end-tag-too-early-ignored
```

## prints {"mode":"beautify"}: code

```
length 390085, sha256 14d1a23b37421ac0
<!doctype html><html
  ><body
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
 
…
p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><p>x</p
    ><form><div><p>y</p></div></form></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 120063, sha256 6ab587456585575f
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
length 180063, sha256 4ded840f10320844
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
length 240073, sha256 14848de0b26a22ba
<!DOCTYPE html><html><body><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x<
…
p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><form><div></form><p>y</p></div></body></html>
```
