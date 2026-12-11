## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,17|14,16] open[17,21|18,20] open[21,25|22,24] text[25,26] close[26,31|28,30] open[31,35|32,34] text[35,36] close[36,41|38,40] close[41,49|43,48] close[49,56|51,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="ruby" name[1,5] content[6,49] startTag[0,6] endTag[49,56]
        childNodes: Element[6,49] name="table" name[7,12] content[13,41] startTag[6,13] endTag[41,49]
          childNodes: Element[13,49] name="tbody" name[14,16] content[17,49]
            childNodes: Element[13,49] name="tr" name[14,16] content[17,49] startTag[13,17]
              childNodes: Element[17,49] name="td" name[18,20] content[21,49] startTag[17,21]
                childNodes[0]: Element[21,31] name="rt" name[22,24] content[25,26] startTag[21,25] endTag[26,31]
                  childNodes: Text[25,26] value="a"
                childNodes[1]: Element[31,41] name="rt" name[32,34] content[35,36] startTag[31,35] endTag[36,41]
                  childNodes: Text[35,36] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[21,25]:unexpected-start-tag warning[31,35]:unexpected-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby><table><tr><td><rt>a</rt><rt>b</rt></td></tr></table></ruby>
```

## prints {"mode":"minify"}: code

```
<ruby><table><tr><td><rt>a</rt><rt>b</table></ruby>
```

## prints {"mode":"copy"}: code

```
<ruby><table><tr><td><rt>a</rt><rt>b</rt></table></ruby>
```
