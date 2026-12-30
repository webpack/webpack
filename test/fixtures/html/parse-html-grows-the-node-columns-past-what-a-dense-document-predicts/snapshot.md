## tokenizes: tokens

```
length 1993350, sha256 fec5dc946400fff1
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] open[8,11|9,10] text[11,12] open[12,15|13,14] text[15,16] open[16,19|17,18] text[19,20] open[20,23|21,22] text[23,24] open[24,27|25,26] text[27,28] open
…
159986] text[159987,159988] open[159988,159991|159989,159990] text[159991,159992] open[159992,159995|159993,159994] text[159995,159996] open[159996,159999|159997,159998] text[159999,160000] end=160000
```

## parses: tree

```
length 6671274, sha256 e8008b286a212dde
Document[0,160000]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="p" name[1,2] c
…
t[159995,159996] value="x"
      childNodes[39999]: Element[159996,160000] name="p" name[159997,159998] content[159999,160000] startTag[159996,159999]
        childNodes: Text[159999,160000] value="x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 479964, sha256 8066883ff12b9b30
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
><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p>
```

## prints {"mode":"minify"}: code

```
length 160000, sha256 56b5ebd0261b7f14
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
```

## prints {"mode":"copy"}: code

```
length 160000, sha256 56b5ebd0261b7f14
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
```
