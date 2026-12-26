## tokenizes: tokens

```
length 2531304, sha256 c8bb39cce5fd08e0
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,11|9,10] text[11,12] close[12,16|14,15] open[16,19|17,18] text[19,20] close[20,24|22,23] open[24,27|25,26] text[27,28] close[28,32|30,31] open[32,35|33,34
…
998,239999] open[240000,240003|240001,240002] text[240003,240004] close[240004,240008|240006,240007] open[240008,240011|240009,240010] text[240011,240012] close[240012,240016|240014,240015] end=240016
```

## parses: tree

```
length 5702767, sha256 1aa2151ac858022a
Document[0,240016]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] c
…
="y"
      childNodes[30001]: Element[240008,240016] name="i" name[240009,240010] content[240011,240012] startTag[240008,240011] endTag[240012,240016]
        childNodes: Text[240011,240012] value="z"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 359988, sha256 5b2aa643389c9465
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
length 120020, sha256 a9126c7926130f90
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x</p><b>y</b><i>z</i>
```

## prints {"mode":"copy"}: code

```
length 240016, sha256 7bfe2c9811b967a6
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p>
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><b>y</b><i>z</i>
```
