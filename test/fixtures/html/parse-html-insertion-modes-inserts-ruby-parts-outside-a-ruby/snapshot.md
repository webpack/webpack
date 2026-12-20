## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,10|6,9] text[10,11] open[11,15|12,14] text[15,16] open[16,20|17,19] text[20,21] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="rb" name[1,3] content[4,21] startTag[0,4]
        childNodes[0]: Text[4,5] value="a"
        childNodes[1]: Element[5,21] name="rtc" name[6,9] content[10,21] startTag[5,10]
          childNodes[0]: Text[10,11] value="b"
          childNodes[1]: Element[11,21] name="rp" name[12,14] content[15,21] startTag[11,15]
            childNodes[0]: Text[15,16] value="c"
            childNodes[1]: Element[16,21] name="rt" name[17,19] content[20,21] startTag[16,20]
              childNodes: Text[20,21] value="d"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag warning[5,10]:unexpected-start-tag warning[16,20]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<rb>a<rtc>b<rp>c<rt>d</rt></rp></rtc></rb>
```

## prints {"mode":"minify"}: code

```
<rb>a<rtc>b<rp>c<rt>d</rtc></rb>
```

## prints {"mode":"copy"}: code

```
<rb>a<rtc>b<rp>c<rt>d
```
