## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,13|11,12] open[13,17|14,16] open[17,22|18,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,13] name="b" name[8,9] content[10,13] startTag[7,10]
        childNodes: Element[10,13] name="b" name[11,12] content[13,13] startTag[10,13]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,0] name="b"
          childNodes: Element[17,22] name="img" selfClosing name[18,21] content[22,22] startTag[17,22]
      childNodes[2]: Element[0,22] name="table" name[1,6] content[7,22] startTag[0,7]
        childNodes: Element[13,22] name="tbody" name[14,16] content[17,22]
          childNodes: Element[13,22] name="tr" name[14,16] content[17,22] startTag[13,17]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,13]:unexpected-start-tag-implies-table-voodoo warning[17,22]:unexpected-start-tag-implies-table-voodoo warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><b><b><tr><img />
```

## prints {"mode":"minify"}: code

```
<table><b><b><tr><img>
```

## prints {"mode":"copy"}: code

```
<table><b><b><tr><img>
```
