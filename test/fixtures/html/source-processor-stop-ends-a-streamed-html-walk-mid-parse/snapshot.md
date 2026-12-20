## tokenizes: tokens

```
length 3448964, sha256 33e448ac1aa7b703
open[0,4|1,3] open[4,8|5,7] text[8,9] close[9,14|11,13] open[14,18|15,17] text[18,19] close[19,24|21,23] open[24,28|25,27] text[28,29] close[29,34|31,33] open[34,38|35,37] text[38,39] close[39,44|41,4
…
85,399987] text[399988,399989] close[399989,399994|399991,399993] open[399994,399998|399995,399997] text[399998,399999] close[399999,400004|400001,400003] close[400004,400009|400006,400008] end=400009
```

## parses: tree

```
length 7895823, sha256 15362acd56951420
Document[0,400009]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,400009] name="ul" name[1,3
…
        childNodes[39999]: Element[399994,400004] name="li" name[399995,399997] content[399998,399999] startTag[399994,399998] endTag[399999,400004]
          childNodes: Text[399998,399999] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 520010, sha256 b3509dd94f27a022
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
length 200009, sha256 54d606a331211b01
<ul><li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<
…
<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x<li>x</ul>
```

## prints {"mode":"copy"}: code

```
length 400009, sha256 5bf08643e2f7118a
<ul><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x<
…
</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li><li>x</li></ul>
```
