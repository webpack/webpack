## tokenizes: tokens

```
length 2558964, sha256 e0f5f3ead3dd0241
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] open[24,28|25,27] text[28,29] close[29,34|31,33] open[34,38|35,37] text[38,39] close[39,44|41,4
…
85,299987] text[299988,299989] close[299989,299994|299991,299993] open[299994,299998|299995,299997] text[299998,299999] close[299999,300004|300001,300003] close[300004,300009|300006,300008] end=300009
```

## parses: tree

```
length 5885823, sha256 2b6677e3f2e1598f
Document[0,300009]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,300009] name="ul" name[1,3
…
        childNodes[29999]: Element[299994,300004] name="li" name[299995,299997] content[299998,299999] startTag[299994,299998] endTag[299999,300004]
          childNodes: Text[299998,299999] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 390010, sha256 cfb8fcb900295d40
<ul
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
 
…
 ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li
  ><li>x</li></ul
>
```

## prints {"mode":"minify"}: code

```
length 150009, sha256 93156bb12010d519
<ul><li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<
…
<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x</ul>
```

## prints {"mode":"copy"}: code

```
length 300009, sha256 4cd3da9a3aa31fe9
<ul><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x<
…
</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li></ul>
```
