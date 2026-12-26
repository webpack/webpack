## tokenizes: tokens

```
length 3027029, sha256 76de214d6b5c033c
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,32|28,31] open[32,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] close[43,47|45,46] open[47,50|48,49] open[50,53
…
300023,300024] close[300024,300028|300026,300027] close[300028,300032|300030,300031] close[300032,300038|300034,300037] close[300038,300045|300040,300044] close[300045,300052|300047,300051] end=300052
```

## parses: tree

```
length 6726550, sha256 d538325de0ab7de3
Document[0,300052]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,300052] name="html" name[16,20] content[21,300045] startTag[15,21] endTag[300045,300052]
    childNodes[0]: El
…
32]
          childNodes: Element[300020,300028] name="b" name[300021,300022] content[300023,300024] startTag[300020,300023] endTag[300024,300028]
            childNodes: Text[300023,300024] value="x"
```

## prints {"mode":"beautify"}: code

```
length 440069, sha256 6202b6ce42e6d855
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
length 220046, sha256 d2386589342c3014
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
length 300052, sha256 5e03408a1a88504c
<!DOCTYPE html><html><body><div><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p>
…
<p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></div></body></html>
```
