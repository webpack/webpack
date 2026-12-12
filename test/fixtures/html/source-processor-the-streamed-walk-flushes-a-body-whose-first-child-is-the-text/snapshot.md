## tokenizes: tokens

```
length 1626083, sha256 4d02dfd91548ca52
open[0,6|1,5] open[6,12|7,11] open[12,18|13,17] open[18,24|19,23] open[24,30|25,29] open[30,36|31,35] open[36,42|37,41] open[42,48|43,47] open[48,54|49,53] open[54,60|55,59] open[60,66|61,65] open[66,
…
9989,299993] open[299994,300000|299995,299999] open[300000,300006|300001,300005] text[300006,300007] open[300007,300010|300008,300009] text[300010,300011] close[300011,300015|300013,300014] end=300015
```

## parses: tree

```
length 6791230, sha256 2ef2259df560660a
Document[0,300015]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,300006] name="head" name[1,5] content[6,300006] startTag[0,6]
      childNodes[0]: Element[6,12] name="meta" self
…
alue="x"
      childNodes[1]: Element[300007,300015] name="p" name[300008,300009] content[300010,300011] startTag[300007,300010] endTag[300011,300015]
        childNodes: Text[300010,300011] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 300022, sha256 13d2ee1c2867141a
<head><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><m
…
eta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta></head>x<p>y</p>
```

## prints {"mode":"minify"}: code

```
length 300018, sha256 eb23fc503184950d
<head><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><m
…
a><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta></head>x<p>y
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"flushed"}}: check

```
length 350076, sha256 a74986e62bd96fc1
{"asserted":[50000,["+p","-p","-body","-html"],"meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta"
…
a","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","meta","head","p","body","html",[]]}
```

## prints {"visit":{"fixture":"walk"},"check":{"fixture":"flushed"}}: visits

```
length 600041, sha256 b5ad238c3ff2fb84
+html
+head
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-m
…
ta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
+meta
-meta
-head
+body
+p
-p
-body
-html
```

## prints {"mode":"copy"}: code

```
length 300015, sha256 04236e8b305873a8
<head><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><m
…
meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta><meta>x<p>y</p>
```
