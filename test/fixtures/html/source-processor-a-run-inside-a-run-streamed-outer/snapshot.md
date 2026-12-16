## tokenizes: tokens

```
length 2531294, sha256 46382bdf7189ce9c
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,16|14,15] text[16,17] close[17,21|19,20] open[21,24|22,23] text[24,25] close[25,29|27,28] open[29,32|30,31] text[32,33] close[33,37|35,3
…
98,239999] text[240000,240001] close[240001,240005|240003,240004] close[240005,240011|240007,240010] open[240011,240015|240012,240014] text[240015,240018] close[240018,240023|240020,240022] end=240023
```

## parses: tree

```
length 5822716, sha256 4fcade2a6a863e4c
Document[0,240023]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,240011] name="div" name
…
e="a"
      childNodes[1]: Element[240011,240023] name="em" name[240012,240014] content[240015,240018] startTag[240011,240015] endTag[240018,240023]
        childNodes: Text[240015,240018] value="end"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 330024, sha256 c9813a4c33baeefd
<div
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a<
…
a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p
  ><p>a</p></div
><em>end</em>
```

## prints {"mode":"minify"}: code

```
length 120023, sha256 98beeb07ab6016a1
<div><p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>
…
>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a<p>a</div><em>end</em>
```

## prints {"mode":"copy"}: code

```
length 240023, sha256 e3f9c2b099607367
<div><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>
…
>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p><p>a</p></div><em>end</em>
```
