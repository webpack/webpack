## tokenizes: tokens

```
length 3421558, sha256 62522a3a2412df85
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,31] close[31,35|33,34] open[35,38|36,37] text[38,39] close[39,43|41,42] open[43,46|44,45] text[46,47] clos
…
|320033,320034|320038,320039]" open[320027,320040|320028,320029] text[320040,334040] close[334040,334044|334042,334043] close[334044,334051|334046,334050] close[334051,334058|334053,334057] end=334058
```

## parses: tree

```
length 7669017, sha256 cc26736ff688483d
Document[0,334058]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,334058] name="html" name[16,20] content[21,334051] startTag[15,21] endTag[334051,334058]
    childNodes[0]: El
…
ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b"
```

## prints {"mode":"beautify"}: code

```
length 534082, sha256 b2e61b611acdd81c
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
length 166046, sha256 5883d0bd173c049e
<!doctype html><body><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
a&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b</body></html>
```

## prints {"visit":{"fixture":"texts"},"check":{"fixture":"merged"}}: check

```
length 172022, sha256 33790edf690f81db
{"asserted":[["x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x","x
…
&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&ba&b"]}
```

## prints {"visit":{"fixture":"texts"},"check":{"fixture":"merged"}}: visits

```
length 86000, sha256 dd5d87c11d0068f0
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
length 334058, sha256 62d46a1de448e5b8
<!DOCTYPE html><html><body><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x<
…
a&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;ba&amp;b</p></body></html>
```
