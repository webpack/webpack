## tokenizes: tokens

```
open[0,6|1,5] open[6,11|7,10] open[11,18|12,17] open[18,22|19,21] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="ruby" name[1,5] content[6,22] startTag[0,6]
        childNodes: Element[6,22] name="rtc" name[7,10] content[11,22] startTag[6,11]
          childNodes[0]: Element[18,22] name="rb" name[19,21] content[22,22] startTag[18,22]
          childNodes[1]: Element[11,22] name="table" name[12,17] content[18,22] startTag[11,18]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[18,22]:unexpected-start-tag-implies-table-voodoo warning[18,22]:unexpected-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<ruby><rtc><table><rb></rb></table></rtc></ruby>
```

## prints {"mode":"beautify"}: code

```
<ruby><rtc><table><rb></rb></table></rtc></ruby>
```
