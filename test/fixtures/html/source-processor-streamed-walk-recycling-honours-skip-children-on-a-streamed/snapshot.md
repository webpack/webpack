## tokenizes: tokens

```
length 6187029, sha256 beb31d8800b8aa66
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,32|28,31] open[32,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] close[43,47|45,46] open[47,50|48,49] open[50,53
…
600023,600024] close[600024,600028|600026,600027] close[600028,600032|600030,600031] close[600032,600038|600034,600037] close[600038,600045|600040,600044] close[600045,600052|600047,600051] end=600052
```

## parses: tree

```
length 13626550, sha256 935eba1d89140eb1
Document[0,600052]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,600052] name="html" name[16,20] content[21,600045] startTag[15,21] endTag[600045,600052]
    childNodes[0]: El
…
32]
          childNodes: Element[600020,600028] name="b" name[600021,600022] content[600023,600024] startTag[600020,600023] endTag[600024,600028]
            childNodes: Text[600023,600024] value="x"
```

## prints {"mode":"beautify"}: code

```
length 880069, sha256 7b2de3fe372fe1ec
<!doctype html><html
  ><body
    ><div
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      
…
 ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p
      ><p><b>x</b></p></div
    ></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 440046, sha256 ed13112ce23d78a1
<!doctype html><body><div><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</
…
</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></div></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"skipped"}}: check

```
{"asserted":[["+div"],["-div"],[],"head","div","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"skipped"}}: visits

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
length 600052, sha256 5645d78c9df808d3
<!DOCTYPE html><html><body><div><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p>
…
<p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></div></body></html>
```
