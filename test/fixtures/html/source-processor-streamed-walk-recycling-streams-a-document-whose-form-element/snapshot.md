## tokenizes: tokens

```
length 6225012, sha256 d4592c2fc3c81f50
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,33|28,32] open[33,36|34,35] text[36,37] close[37,41|39,40] close[41,48|43,47] open[48,54|49,53] open[54,57|55,56] text[57,58
…
[840012,840015|840013,840014] text[840015,840016] close[840016,840020|840018,840019] close[840020,840027|840022,840026] close[840027,840034|840029,840033] close[840034,840041|840036,840040] end=840041
```

## parses: tree

```
length 12683486, sha256 7f2289e9273f9df4
Document[0,840041]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,840041] name="html" name[16,20] content[21,840034] startTag[15,21] endTag[840034,840041]
    childNodes[0]: El
…
840012]
        childNodes: Element[840012,840020] name="p" name[840013,840014] content[840015,840016] startTag[840012,840015] endTag[840016,840020]
          childNodes: Text[840015,840016] value="x"
```

## prints {"mode":"beautify"}: code

```
length 1040048, sha256 15e28f2b375af153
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
length 680035, sha256 7b2045be9a6606f4
<!doctype html><body><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>
…
form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form><form><p>x</form></body></html>
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"forms"}}: check

```
length 640018, sha256 3b46f1269ed4e490
{"asserted":[["+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+form","+
…
form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form","-form"]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"forms"}}: visits

```
length 720035, sha256 dfc9f196799cd797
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
length 440050, sha256 8bb997d0ee183b78
{"asserted":[40000,40000,"head","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p"
…
form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","p","form","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"formsBalanced"}}: visits

```
length 720035, sha256 dfc9f196799cd797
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
length 840041, sha256 4704a6c346dd52e5
<!DOCTYPE html><html><body><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form
…
rm><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form><form><p>x</p></form></body></html>
```
