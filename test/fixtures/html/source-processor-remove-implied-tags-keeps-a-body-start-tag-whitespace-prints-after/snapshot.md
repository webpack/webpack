## tokenizes: tokens

```
open[0,7|1,5|5,6]/ text[7,8] open[8,15|9,14] open[15,19|16,18] open[19,27|20,26] open[27,31|28,30] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,31] name="body" name[1,5] content[7,31] startTag[0,7]
      childNodes[0]: Text[7,8] value=" "
      childNodes[1]: Element[19,31] name="option" name[20,26] content[27,31] startTag[19,27]
        childNodes: Element[27,31] name="li" name[28,30] content[31,31] startTag[27,31]
      childNodes[2]: Element[8,31] name="table" name[9,14] content[15,31] startTag[8,15]
        childNodes: Element[15,31] name="tbody" name[16,18] content[19,31]
          childNodes: Element[15,31] name="tr" name[16,18] content[19,31] startTag[15,19]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[0,7]:non-void-html-element-start-tag-with-trailing-solidus warning[19,27]:unexpected-start-tag-implies-table-voodoo warning[27,31]:unexpected-start-tag-implies-table-voodoo warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body /> <table><tr><option><li>
```

## prints {"mode":"minify"}: code

```
<body> <table><tr><option><li>
```

## prints {"mode":"minify","collapseWhitespace":"all","removeImpliedTags":"all"}: code

```
<body> <table><tr><option><li>
```

## prints {"mode":"copy"}: code

```
<body/> <table><tr><option><li>
```
