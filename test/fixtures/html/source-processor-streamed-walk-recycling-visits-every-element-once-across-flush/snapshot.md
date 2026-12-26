## tokenizes: tokens

```
length 3026960, sha256 afc275531db2098b
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] open[30,33|31,32] text[33,34] close[34,38|36,37] close[38,42|40,41] open[42,45|43,44] open[45,48|46,47] text[48,49
…
[300015,300018|300016,300017] text[300018,300019] close[300019,300023|300021,300022] close[300023,300027|300025,300026] close[300027,300034|300029,300033] close[300034,300041|300036,300040] end=300041
```

## parses: tree

```
length 6606417, sha256 ec0c6c5d44e6145a
Document[0,300041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,300041] name="html" name[16,20] content[21,300034] startTag[15,21] endTag[300034,300041]
    childNodes[0]: El
…
300027]
        childNodes: Element[300015,300023] name="b" name[300016,300017] content[300018,300019] startTag[300015,300018] endTag[300019,300023]
          childNodes: Text[300018,300019] value="x"
```

## prints {"mode":"beautify"}: code

```
length 400048, sha256 73349775ba68bcc6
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
length 220035, sha256 f707fb76b6cb4829
<!doctype html><body><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p>
…
p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"visitsEachOnce"}}: check

```
length 400044, sha256 633bd801fdc38055
{"asserted":[["+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","+p","
…
p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b","+p","+b"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"visitsEachOnce"}}: visits

```
length 240035, sha256 8ef3a181bb181fa8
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
length 440014, sha256 07fe2834027bda63
{"asserted":[["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b",
…
,["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"],["+p","+b","-b","-p"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"keepsParents"}}: visits

```
length 240035, sha256 8ef3a181bb181fa8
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
length 300041, sha256 a8068d43c2e06434
<!DOCTYPE html><html><body><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x<
…
b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></body></html>
```
