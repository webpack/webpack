## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,22|12,21] text[22,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="table" name[1,6] content[7,23] startTag[0,7]
        childNodes: Element[7,23] name="tbody" name[8,10] content[11,23]
          childNodes: Element[7,23] name="tr" name[8,10] content[11,23]
            childNodes: Element[7,23] name="td" name[8,10] content[11,23] startTag[7,11]
              childNodes: Element[11,23] name="plaintext" name[12,21] content[22,23] startTag[11,22]
                childNodes: Text[22,23] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><td><plaintext>a
```

## prints {"mode":"beautify"}: code

```
<table><td><plaintext>a
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<table><td><plaintext>a
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="table" name[1,6] content[7,23] startTag[0,7]
        childNodes: Element[7,23] name="tbody" name[8,10] content[11,23]
          childNodes: Element[7,23] name="tr" name[8,10] content[11,23]
            childNodes: Element[7,23] name="td" name[8,10] content[11,23] startTag[7,11]
              childNodes: Element[11,23] name="plaintext" name[12,21] content[22,23] startTag[11,22]
                childNodes: Text[22,23] value="a"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[23,23]:expected-closing-tag-but-got-eof
```
