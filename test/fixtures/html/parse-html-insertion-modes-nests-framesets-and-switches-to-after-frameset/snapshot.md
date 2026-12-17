## tokenizes: tokens

```
open[0,7|1,6] close[7,15|9,14] close[15,23|17,22] open[23,33|24,32] open[33,40|34,39] open[40,50|41,49] open[50,57|51,56] close[57,68|59,67] open[68,78|69,77] text[78,99] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[23,99] name="frameset" name[24,32] content[33,99] startTag[23,33]
      childNodes[0]: Element[33,40] name="frame" selfClosing name[34,39] content[40,40] startTag[33,40]
      childNodes[1]: Element[40,57] name="frameset" name[41,49] content[50,57] startTag[40,50]
        childNodes: Element[50,57] name="frame" selfClosing name[51,56] content[57,57] startTag[50,57]
      childNodes[2]: Element[68,99] name="noframes" name[69,77] content[78,99] startTag[68,78]
        childNodes: Text[78,99] value="</frameset><noframes>"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:unexpected-start-tag-ignored warning[7,15]:unexpected-end-tag warning[15,23]:unexpected-end-tag warning[23,33]:unexpected-start-tag warning[99,99]:expected-named-closing-tag-but-got-eof warning[99,99]:eof-in-frameset
```

## prints {"mode":"beautify"}: code

```
<frameset
  ><frame
    ><frameset
      ><frame></frameset><noframes></frameset><noframes></noframes></frameset>
```

## prints {"mode":"copy"}: code

```
<frame></frame></frame><frameset><frame><frameset><frame></frameset><noframes></frameset><noframes>
```

## prints {"mode":"minify"}: code

```
<frameset><frame><frameset><frame></frameset><noframes></frameset><noframes></noframes></frameset>
```
