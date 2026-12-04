## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,24|15,23] open[24,31|25,30] open[31,38|32,37] open[38,42|39,41] open[42,47|43,46] end=47
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,47] name="mtext" name[8,13] content[14,47] startTag[7,14]
        childNodes: Element[14,47] name="template" name[15,23] content[24,47] startTag[14,24]
          content: DocumentFragment[0,0]
            childNodes[0]: Element[38,47] name="rt" name[39,41] content[42,47] startTag[38,42]
              childNodes: Element[42,47] name="rtc" name[43,46] content[47,47] startTag[42,47]
            childNodes[1]: Element[24,47] name="table" name[25,30] content[31,47] startTag[24,31]
              childNodes: Element[31,47] name="tfoot" name[32,37] content[38,47] startTag[31,38]
      childNodes[1]: Element[0,47] name="table" name[1,6] content[7,47] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,14]:unexpected-start-tag-implies-table-voodoo warning[38,42]:unexpected-start-tag-implies-table-voodoo warning[38,42]:unexpected-start-tag warning[42,47]:unexpected-start-tag-implies-table-voodoo warning[42,47]:unexpected-start-tag warning[47,47]:eof-in-template warning[47,47]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><mtext><template><table><tfoot><rt><rtc>
```

## prints {"mode":"beautify"}: code

```
<table><mtext><template><table><tfoot><rt><rtc>
```
