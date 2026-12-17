## tokenizes: tokens

```
length 3054, sha256 96f3877a5eb75b7d
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] open[31,38|32,37] text[38,54] close[54,62|56,61] attr[65,70|72,83|71,72|83,84]" open[62,85|63,64] text[85,87] close[87,
…
r[913,918|920,932|919,920|932,933]" open[910,934|911,912] text[934,937] close[937,941|939,940] attr[944,949|951,963|950,951|963,964]" open[941,965|942,943] text[965,968] close[968,972|970,971] end=972
```

## parses: tree

```
length 8274, sha256 6228e044765a6b93
Document[0,972]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,31] name="title" name[1
…
] content[965,968] startTag[941,965] endTag[968,972]
        attributes: Attribute[944,964] name="style" value="margin: 29px" name[944,949] value[951,963]
        childNodes: Text[965,968] value="x29"
```

## prints {"mode":"beautify"}: code

```
length 1032, sha256 43f38ff7133ed78f
<!doctype html><title>t</title><style>b { color: red }</style><p
  style="margin: 0px"
  >x0</p
><p style="margin: 1px">x1</p><p style="margin: 2px">x2</p><p
  style="margin: 3px"
  >x3</p
><p style="
…
p><p
  style="margin: 24px"
  >x24</p
><p style="margin: 25px">x25</p><p style="margin: 26px">x26</p><p
  style="margin: 27px"
  >x27</p
><p style="margin: 28px">x28</p><p style="margin: 29px">x29</p>
```

## prints {"mode":"minify"}: code

```
length 852, sha256 729c66967239ddf2
<!doctype html><title>t</title><style>b { color: red }</style><p style="margin: 0px">x0<p style="margin: 1px">x1<p style="margin: 2px">x2<p style="margin: 3px">x3<p style="margin: 4px">x4<p style="mar
…
: 22px">x22<p style="margin: 23px">x23<p style="margin: 24px">x24<p style="margin: 25px">x25<p style="margin: 26px">x26<p style="margin: 27px">x27<p style="margin: 28px">x28<p style="margin: 29px">x29
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"minifyStyleAttributes"},"check":{"fixture":"check"}}: code

```
length 762, sha256 765c3ffd1460a824
<!doctype html><title>t</title><style>b { color: red }</style><p style=margin:0px>x0<p style=margin:1px>x1<p style=margin:2px>x2<p style=margin:3px>x3<p style=margin:4px>x4<p style=margin:5px>x5<p sty
…
21px>x21<p style=margin:22px>x22<p style=margin:23px>x23<p style=margin:24px>x24<p style=margin:25px>x25<p style=margin:26px>x26<p style=margin:27px>x27<p style=margin:28px>x28<p style=margin:29px>x29
```

## prints {"mode":"minify","renderEmbeddedSource":{"fixture":"minifyStyleAttributes"},"check":{"fixture":"check"}}: check

```
{"length":762,"offers":{"css/html":31},"elements":0}
```

## prints {"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: code

```
length 852, sha256 729c66967239ddf2
<!doctype html><title>t</title><style>b { color: red }</style><p style="margin: 0px">x0<p style="margin: 1px">x1<p style="margin: 2px">x2<p style="margin: 3px">x3<p style="margin: 4px">x4<p style="mar
…
: 22px">x22<p style="margin: 23px">x23<p style="margin: 24px">x24<p style="margin: 25px">x25<p style="margin: 26px">x26<p style="margin: 27px">x27<p style="margin: 28px">x28<p style="margin: 29px">x29
```

## prints {"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: check

```
{"length":852,"offers":{},"elements":35}
```

## prints {"mode":"minify","visit":{"fixture":"countElements"},"check":{"fixture":"check"}}: visits

```
#10 p
#20 p
#30 p
```

## prints {"visit":{"fixture":"countElements"}}: visits

```
#10 p
#20 p
#30 p
```

## parses {"check":{"fixture":"lengths"}}: check

```
[8274,0]
```

## prints {"mode":"copy"}: code

```
length 972, sha256 1da093beb4fdab1c
<!DOCTYPE html><title>t</title><style>b { color: red }</style><p style="margin: 0px">x0</p><p style="margin: 1px">x1</p><p style="margin: 2px">x2</p><p style="margin: 3px">x3</p><p style="margin: 4px"
…
 23px">x23</p><p style="margin: 24px">x24</p><p style="margin: 25px">x25</p><p style="margin: 26px">x26</p><p style="margin: 27px">x27</p><p style="margin: 28px">x28</p><p style="margin: 29px">x29</p>
```
