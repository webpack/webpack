## tokenizes: tokens

```
length 2531558, sha256 a38c590b3d472c8b
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,31] close[31,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] open[43,46|44,45] text[46,47] clos
…
|240033,240034|240038,240039]" open[240027,240040|240028,240029] text[240040,254040] close[254040,254044|254042,254043] close[254044,254051|254046,254050] close[254051,254058|254053,254057] end=254058
```

## parses: tree

```
length 5709017, sha256 51a4fcfdffbca1c4
Document[0,254058]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,254058] name="html" name[16,20] content[21,254051] startTag[15,21] endTag[254051,254058]
    childNodes[0]: El
…
ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b"
```

## prints {"mode":"beautify"}: code

```
length 404082, sha256 8163ef4821089749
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
amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;b</p
    ></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
length 126046, sha256 90b1ed39425ef352
<!doctype html><body><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
a&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b</body></html>
```

## prints {"visit":{"fixture":"texts"},"check":{"fixture":"merged"}}: check

```
length 132022, sha256 10947d584d1abd27
{"asserted":[["x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x
…
&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b"]}
```

## prints {"visit":{"fixture":"texts"},"check":{"fixture":"merged"}}: visits

```
length 66000, sha256 51a1358171dffa8c
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x
x

…
&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b
```

## prints {"mode":"copy"}: code

```
length 254058, sha256 87afc36e8cdc3891
<!DOCTYPE html><html><body><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x<
…
a&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;b</p></body></html>
```
