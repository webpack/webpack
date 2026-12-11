## tokenizes: tokens

```
length 669, sha256 d72b888320e6bb61
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,36|32,35] warning[36,37]:unexpected-null-character warning[45,46]:unexpected-null-character text[36,46] attr[54
…
:unexpected-null-character text[109,118] close[118,124|120,123] comment[124,1231|128,1228|124,128]<!-- attr[1237,1244|1246,1251|1245,1246|1251,1252]" open[1231,1253|1232,1236] text[1253,1254] end=1254
```

## parses: tree

```
length 2376, sha256 990f8268f30d46b7
Document[0,1254]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,31] name="title" name[16,
…
1232,1236] content[1253,1253] startTag[1231,1253]
        attributes: Attribute[1237,1252] name="charset" value="utf-8" name[1237,1244] value[1246,1251]
      childNodes[3]: Text[1253,1254] value="\n"
```

## parses: errors

```
warning[36,37]:unexpected-null-character warning[45,46]:unexpected-null-character warning[36,37]:invalid-codepoint warning[45,46]:invalid-codepoint warning[88,89]:unexpected-null-character warning[97,98]:unexpected-null-character warning[109,110]:unexpected-null-character warning[117,118]:unexpected-null-character warning[109,110]:invalid-codepoint warning[117,118]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
length 1271, sha256 b9947ceda374b910
"<!doctype html><title>t</title><pre>charset0<script charset=\"utf-8\" src=\"a.js\" title=\"\u0000charset0\u0000\"></script>charset</pre><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta charset=\"utf-8\">\n"
```

## prints {"mode":"minify"}: code

```
"<!doctype html><title>t</title><pre>charset0<script charset=utf-8 src=a.js title=\u0000charset0\u0000></script>charset</pre><meta charset=utf-8>\n"
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
"<!doctype html><title>t</title><pre>charset0<script src=a.js title=\u0000charset0\u0000></script>charset</pre><meta charset=utf-8>\n"
```

## prints {"mode":"copy"}: code

```
length 1295, sha256 7c3b7abe355defc1
"<!doctype html><title>t</title><pre>\u0000charset0\u0000<script charset=\"utf-8\" src=\"a.js\" title=\"\u0000charset0\u0000\"></script>\u0000charset\u0000</pre><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta charset=\"utf-8\">\n"
```
