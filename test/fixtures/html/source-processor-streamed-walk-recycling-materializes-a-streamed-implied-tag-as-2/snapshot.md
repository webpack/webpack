## tokenizes: tokens

```
length 2531351, sha256 144cbd219672f98f
open[0,4|1,3] open[4,11|5,10] text[11,23] close[23,31|25,30] open[31,34|32,33] text[34,35] close[35,39|37,38] open[39,42|40,41] text[42,43] close[43,47|45,46] open[47,50|48,49] text[50,51] close[51,55
…
013,240014] open[240015,240018|240016,240017] text[240018,240019] close[240019,240023|240021,240022] open[240023,240026|240024,240025] text[240026,240027] close[240027,240031|240029,240030] end=240031
```

## parses: tree

```
length 5702727, sha256 d6919580cb862c09
Document[0,240031]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[4,31] name="style" name[5
…
="x"
      childNodes[30000]: Element[240023,240031] name="p" name[240024,240025] content[240026,240027] startTag[240023,240026] endTag[240027,240031]
        childNodes: Text[240026,240027] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
length 330044, sha256 716a5c42b0db16e5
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
length 120040, sha256 412ed930e4607faf
<body><style>a{color:red}</style><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x</body>
```

## prints {"mode":"copy"}: code

```
length 240031, sha256 8090188920198b72
<tr><style>a{color:red}</style><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><
…
<p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p><p>x</p>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
length 120033, sha256 9ea77c89792db78e
<body><style>a{color:red}</style><p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>
…
<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x<p>x
```
