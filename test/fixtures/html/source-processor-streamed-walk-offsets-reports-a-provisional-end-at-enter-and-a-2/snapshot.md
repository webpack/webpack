## tokenizes: tokens

```
length 3026823, sha256 34591fa926302043
attr[5,7|8,13] open[0,14|1,4] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
n[299999,300002|300000,300001] open[300002,300005|300003,300004] text[300005,300006] close[300006,300010|300008,300009] close[300010,300014|300012,300013] close[300014,300020|300016,300019] end=300020
```

## parses: tree

```
length 6726366, sha256 d7b0a38aed61e5c0
Document[0,300020]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,300020] name="div" name[1,
…
14]
          childNodes: Element[300002,300010] name="b" name[300003,300004] content[300005,300006] startTag[300002,300005] endTag[300006,300010]
            childNodes: Text[300005,300006] value="x"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 360023, sha256 11679ca7b170dea5
<div id="outer"
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><
…
><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p
  ><p><b>x</b></p></div
>
```

## prints {"mode":"minify"}: code

```
length 220020, sha256 8b50c1809e32a4b5
<div id=outer><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b
…
b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></div>
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endsAtBoth"}}: check

```
{"asserted":[14,300020]}
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endsAtBoth"}}: visits

```
enter 14
exit 300020
```

## prints {"mode":"copy"}: code

```
length 300020, sha256 945d36982f415c4f
<div id=outer><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></div>
```
