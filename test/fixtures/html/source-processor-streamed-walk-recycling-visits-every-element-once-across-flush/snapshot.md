## tokenizes: tokens

```
length 6186960, sha256 cef2d12772fe1df7
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] open[30,33|31,32] text[33,34] close[34,38|36,37] close[38,42|40,41] open[42,45|43,44] open[45,48|46,47] text[48,49
…
[600015,600018|600016,600017] text[600018,600019] close[600019,600023|600021,600022] close[600023,600027|600025,600026] close[600027,600034|600029,600033] close[600034,600041|600036,600040] end=600041
```

## parses: tree

```
length 13386417, sha256 25a2600d8905d651
Document[0,600041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,600041] name="html" name[16,20] content[21,600034] startTag[15,21] endTag[600034,600041]
    childNodes[0]: El
…
600027]
        childNodes: Element[600015,600023] name="b" name[600016,600017] content[600018,600019] startTag[600015,600018] endTag[600019,600023]
          childNodes: Text[600018,600019] value="x"
```

## prints {"mode":"beautify"}: code

```
length 800048, sha256 8131a8f29ad6c0aa
<!doctype html><html
  ><body
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b
…
p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p
    ><p><b>x</b></p></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 440035, sha256 dbfc515f7ee86941
<!doctype html><body><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p>
…
p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"visitsEachOnce"}}: check

```
length 800044, sha256 0b88b950666d6f0c
{"asserted":[["+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","
…
p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"visitsEachOnce"}}: visits

```
length 480035, sha256 018cdad975a6e7be
+html
+head
-head
+body
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
…
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
-body
-html
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"keepsParents"}}: check

```
length 880014, sha256 d8a568395a057680
{"asserted":[["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b",
…
,["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"keepsParents"}}: visits

```
length 480035, sha256 018cdad975a6e7be
+html
+head
-head
+body
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
…
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
+p
+b
-b
-p
-body
-html
```

## prints {"visit":{"fixture":"skipRoot"}}: visits

```
+doc
-doc
```

## prints {"mode":"copy"}: code

```
length 600041, sha256 8e79d82e67ff0fc6
<!DOCTYPE html><html><body><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x<
…
b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></body></html>
```
