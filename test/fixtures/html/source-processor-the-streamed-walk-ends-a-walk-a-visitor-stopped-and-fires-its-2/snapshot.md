## tokenizes: tokens

```
length 3421304, sha256 c6d366089d04227c
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,11|9,10] text[11,12] close[12,16|14,15] open[16,19|17,18] text[19,20] close[20,24|22,23] open[24,27|25,26] text[27,28] close[28,32|30,31] open[32,35|33,34
…
998,319999] open[320000,320003|320001,320002] text[320003,320004] close[320004,320008|320006,320007] open[320008,320011|320009,320010] text[320011,320012] close[320012,320016|320014,320015] end=320016
```

## parses: tree

```
length 7662767, sha256 adaec0ed931785d4
Document[0,320016]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] c
…
="y"
      childNodes[40001]: Element[320008,320016] name="i" name[320009,320010] content[320011,320012] startTag[320008,320011] endTag[320012,320016]
        childNodes: Text[320011,320012] value="z"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 479988, sha256 5bee6f1b9d03e4f2
<p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x<
…
 >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p
  >x</p
><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><b>y</b><i>z</i>
```

## prints {"mode":"minify"}: code

```
length 160020, sha256 0411606eaf429c7f
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x</p><b>y</b><i>z</i>
```

## prints {"mode":"copy"}: code

```
length 320016, sha256 1a2ffe2d9bdcf3fa
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p>
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><b>y</b><i>z</i>
```
