## tokenizes: tokens

```
length 3421351, sha256 70154d9626c38fc2
open[0,4|1,3] open[4,11|5,10] text[11,23] close[23,31|25,30] open[31,34|32,33] text[34,35] close[35,39|37,38] open[39,42|40,41] text[42,43] close[43,47|45,46] open[47,50|48,49] text[50,51] close[51,55
…
013,320014] open[320015,320018|320016,320017] text[320018,320019] close[320019,320023|320021,320022] open[320023,320026|320024,320025] text[320026,320027] close[320027,320031|320029,320030] end=320031
```

## parses: tree

```
length 7662727, sha256 8911e8ac7f5545a0
Document[0,320031]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[4,31] name="style" name[5
…
="x"
      childNodes[40000]: Element[320023,320031] name="p" name[320024,320025] content[320026,320027] startTag[320023,320026] endTag[320027,320031]
        childNodes: Text[320026,320027] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
length 440044, sha256 017623962e0c6322
<body
  ><style>a{color:red}</style
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
…
x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p
  ><p>x</p></body
>
```

## prints {"mode":"minify"}: code

```
length 160040, sha256 e5258c61afb2e317
<body><style>a{color:red}</style><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x</body>
```

## prints {"mode":"copy"}: code

```
length 320031, sha256 02c0c0396c22e50e
<tr><style>a{color:red}</style><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
length 160033, sha256 48055a29de500561
<body><style>a{color:red}</style><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
```
