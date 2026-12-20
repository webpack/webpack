## tokenizes: tokens

```
attr[6,10|12,14|11,12|14,15]" open[0,16|1,5] open[16,22|17,21] open[22,29|23,28] text[29,30] close[30,38|32,37] close[38,45|40,44] open[45,51|46,50] open[51,61|52,60] text[61,62] close[62,73|64,72] open[73,76|74,75] text[76,81] close[81,85|83,84] close[85,92|87,91] close[92,99|94,98] text[99,100] end=100
```

## parses: tree

```
Document[0,100]
  childNodes: Element[0,100] name="html" name[1,5] content[16,100] startTag[0,16]
    attributes: Attribute[6,15] name="lang" value="en" name[6,10] value[12,14]
    childNodes[0]: Element[16,38] name="head" name[17,21] content[22,38] startTag[16,22]
      childNodes: Element[22,38] name="title" name[23,28] content[29,30] startTag[22,29] endTag[30,38]
        childNodes: Text[29,30] value="H"
    childNodes[1]: Element[45,100] name="body" name[46,50] content[51,100] startTag[45,51]
      childNodes[0]: Element[51,73] name="noscript" name[52,60] content[61,62] startTag[51,61] endTag[62,73]
        childNodes: Text[61,62] value="n"
      childNodes[1]: Element[73,85] name="p" name[74,75] content[76,81] startTag[73,76] endTag[81,85]
        childNodes: Text[76,81] value="after"
      childNodes[2]: Text[99,100] value="\n"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html lang="en"
  ><head><title>H</title></head
  ><body><noscript>n</noscript><p>after</p></body></html
>

```

## prints {"mode":"minify"}: code

```
<html lang=en><head><title>H</title></head><body><noscript>n</noscript><p>after</p>
</body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<html lang=en><title>H</title><body><noscript>n</noscript><p>after</p>

```

## prints {"mode":"copy"}: code

```
<html lang="en"><head><title>H</title></head><body><noscript>n</noscript><p>after</p></body></html>

```
