## tokenizes: tokens

```
length 6186823, sha256 b89a27821636efe2
attr[5,7|8,13] open[0,14|1,4] open[14,17|15,16] open[17,20|18,19] text[20,21] close[21,25|23,24] close[25,29|27,28] open[29,32|30,31] open[32,35|33,34] text[35,36] close[36,40|38,39] close[40,44|42,43
…
n[599999,600002|600000,600001] open[600002,600005|600003,600004] text[600005,600006] close[600006,600010|600008,600009] close[600010,600014|600012,600013] close[600014,600020|600016,600019] end=600020
```

## parses: tree

```
length 13626366, sha256 1e601bf13de7aaf7
Document[0,600020]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,600020] name="div" name[1,
…
14]
          childNodes: Element[600002,600010] name="b" name[600003,600004] content[600005,600006] startTag[600002,600005] endTag[600006,600010]
            childNodes: Text[600005,600006] value="x"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 720023, sha256 61a4d97427499b0d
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
length 440020, sha256 b36bde04f648a4fa
<div id=outer><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b
…
b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b><p><b>x</b></div>
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endsAtBoth"}}: check

```
{"asserted":[14,600020]}
```

## prints {"visit":{"fixture":"ends"},"check":{"fixture":"endsAtBoth"}}: visits

```
enter 14
exit 600020
```

## prints {"mode":"copy"}: code

```
length 600020, sha256 6844de1625ca24f0
<div id=outer><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>
…
p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p><p><b>x</b></p></div>
```
