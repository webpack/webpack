## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] text[11,20] close[20,26|22,25] text[26,29] open[29,34|30,33] text[34,37] close[37,43|39,42] open[43,49|44,48] text[49,52] close[52,59|54,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,59] name="body" name[1,5] content[6,59] startTag[0,6]
      childNodes[0]: Element[6,26] name="div" name[7,10] content[11,20] startTag[6,11] endTag[20,26]
        childNodes: Text[11,20] value="  a   b  "
      childNodes[1]: Text[26,29] value="\n  "
      childNodes[2]: Element[29,43] name="div" name[30,33] content[34,37] startTag[29,34] endTag[37,43]
        childNodes: Text[34,37] value=" c "
      childNodes[3]: Element[43,59] name="span" name[44,48] content[49,52] startTag[43,49] endTag[52,59]
        childNodes: Text[49,52] value=" d "
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><div>  a   b  </div>
  <div> c </div><span> d </span></body>
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<body><div>a b</div><div>c</div><span>d</span></body>
```

## prints {"mode":"minify","collapseWhitespace":"conservative"}: code

```
<body><div> a b </div> <div> c </div><span> d </span></body>
```

## prints {"mode":"minify","collapseWhitespace":"smart"}: code

```
<body><div>a b</div><div>c</div><span> d </span></body>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<body><div> a b </div> <div> c </div><span> d </span></body>
```

## prints {"mode":"copy"}: code

```
<body><div>  a   b  </div>
  <div> c </div><span> d </span>
```
