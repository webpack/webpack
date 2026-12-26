## tokenizes: tokens

```
length 3065012, sha256 30fe63d6392b5bad
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,33|28,32] open[33,36|34,35] text[36,37] close[37,41|39,40] close[41,48|43,47] open[48,54|49,53] open[54,57|55,56] text[57,58
…
[420012,420015|420013,420014] text[420015,420016] close[420016,420020|420018,420019] close[420020,420027|420022,420026] close[420027,420034|420029,420033] close[420034,420041|420036,420040] end=420041
```

## parses: tree

```
length 6283486, sha256 e959304426ee7401
Document[0,420041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,420041] name="html" name[16,20] content[21,420034] startTag[15,21] endTag[420034,420041]
    childNodes[0]: El
…
420012]
        childNodes: Element[420012,420020] name="p" name[420013,420014] content[420015,420016] startTag[420012,420015] endTag[420016,420020]
          childNodes: Text[420015,420016] value="x"
```

## prints {"mode":"beautify"}: code

```
length 520048, sha256 62138b10c7392df0
<!doctype html><html
  ><body
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>
…
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form
    ><form><p>x</p></form></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 340035, sha256 b3cd48ef288482a1
<!doctype html><body><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>
…
form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"forms"}}: check

```
length 320018, sha256 6f54e5002d586792
{"asserted":[["+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+
…
form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"forms"}}: visits

```
length 360035, sha256 dc04a3d7b50d7040
+html
+head
-head
+body
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-f
…
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
-body
-html
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"formsBalanced"}}: check

```
length 220050, sha256 4f57bfefb464b749
{"asserted":[20000,20000,"head","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p"
…
form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"formsBalanced"}}: visits

```
length 360035, sha256 dc04a3d7b50d7040
+html
+head
-head
+body
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-f
…
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
+form
+p
-p
-form
-body
-html
```

## prints {"mode":"copy"}: code

```
length 420041, sha256 63ef4c42bbf5160a
<!DOCTYPE html><html><body><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form
…
rm><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form></body></html>
```
