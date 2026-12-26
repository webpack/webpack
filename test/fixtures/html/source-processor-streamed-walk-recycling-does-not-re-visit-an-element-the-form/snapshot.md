## tokenizes: tokens

```
length 2531652, sha256 34c51befb40ff0c4
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,33|28,32] open[33,36|34,35] text[36,37] close[37,41|39,40] open[41,44|42,43] text[44,45] close[45,49|47,48] open[49,52|50,51
…
[240045,240048|240046,240047] text[240048,240049] close[240049,240053|240051,240052] close[240053,240059|240055,240058] close[240059,240066|240061,240065] close[240066,240073|240068,240072] end=240073
```

## parses: tree

```
length 5823194, sha256 acf34ed49efced0b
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
length 450097, sha256 cfb1bffee0926025
<!doctype html><html
  ><body
    ><form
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
      ><p
…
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
      ><div><p>y</p></div></form
    ></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 120063, sha256 c8862f1e9ba04e5b
<!doctype html><body><form><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<div><p>y</div></form></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divOnce"}}: check

```
{"asserted":[["+div"],["-div"],60009]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divOnce"}}: visits

```
length 180063, sha256 03cb36982aa767cf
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
length 120063, sha256 dfc4d8bea6a2f530
{"asserted":[1,60009,"head","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p",
…
,"p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","p","div","form","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"divBalanced"}}: visits

```
length 180063, sha256 03cb36982aa767cf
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
length 240073, sha256 ff95ef8201a30161
<!DOCTYPE html><html><body><form><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><div></form><p>y</p></div></body></html>
```
