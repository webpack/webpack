## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,26|17,25] text[26,27] close[27,38|29,37] text[38,39] attr[50,51|53,54|52,53|54,55]" warning[39,56]:end-tag-with-attributes close[39,56|41,49] open[56,59|57,58] text[59,60] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,60] name="body" name[1,5] content[6,60] startTag[0,6]
      childNodes[0]: Element[6,56] name="noscript" name[7,15] content[16,56] startTag[6,16]
        childNodes[0]: Element[16,38] name="noscript" name[17,25] content[26,27] startTag[16,26] endTag[27,38]
          childNodes: Text[26,27] value="a"
        childNodes[1]: Text[38,39] value="b"
      childNodes[1]: Element[56,60] name="p" name[57,58] content[59,60] startTag[56,59]
        childNodes: Text[59,60] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[39,56]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<body><noscript><noscript>a</noscript>b</noscript><p>x
```

## prints {"mode":"minify"}: code

```
<body><noscript><noscript>a</noscript>b</noscript x=">"><p>x
```

## prints {"mode":"copy"}: code

```
<body><noscript><noscript>a</noscript>b</noscript x=">"><p>x
```
