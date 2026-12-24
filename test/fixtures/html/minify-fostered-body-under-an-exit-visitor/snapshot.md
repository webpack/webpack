## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,12|6,11] open[12,16|13,15] open[16,24|17,23] open[24,28|25,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[4,5] value=" "
      childNodes[1]: Element[16,28] name="option" name[17,23] content[24,28] startTag[16,24]
        childNodes: Element[24,28] name="li" name[25,27] content[28,28] startTag[24,28]
      childNodes[2]: Element[5,28] name="table" name[6,11] content[12,28] startTag[5,12]
        childNodes: Element[12,28] name="tbody" name[13,15] content[16,28]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[0,4]:unexpected-start-tag-ignored warning[16,24]:unexpected-start-tag-implies-table-voodoo warning[24,28]:unexpected-start-tag-implies-table-voodoo warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body> <table><tr><option><li>
```

## prints {"mode":"minify","visit":{"types":["Element"]}}: visits

```
Element[0,0]
Element[0,0]
/Element
/Element
/Element
```

## prints {"mode":"copy"}: code

```
<tr> <table><tr><option><li>
```
