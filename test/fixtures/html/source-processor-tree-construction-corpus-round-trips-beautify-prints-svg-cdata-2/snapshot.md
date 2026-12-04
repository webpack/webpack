## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content warning[14,15]:unexpected-null-character comment[5,18|7,17|5,7]<! close[18,24|20,23] open[24,34|25,33] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[24,34] name="frameset" name[25,33] content[34,34] startTag[24,34]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[14,15]:unexpected-null-character warning[5,18]:invalid-codepoint warning[24,34]:unexpected-start-tag warning[34,34]:eof-in-frameset
```

## prints {"mode":"minify"}: code

```
<frameset></frameset>
```

## prints {"mode":"beautify"}: code

```
<frameset></frameset>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[24,34] name="frameset" name[25,33] content[34,34] startTag[24,34]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[14,15]:unexpected-null-character warning[5,18]:invalid-codepoint warning[24,34]:unexpected-start-tag warning[34,34]:eof-in-frameset
```
