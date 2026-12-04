## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] open[15,26|16,25] text[26,27] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,27] name="rb" name[8,10] content[11,27] startTag[7,11]
        childNodes: Element[11,27] name="dd" name[12,14] content[15,27] startTag[11,15]
          childNodes: Element[15,27] name="plaintext" name[16,25] content[26,27] startTag[15,26]
            childNodes: Text[26,27] value="a"
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,27] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-start-tag-implies-table-voodoo warning[7,11]:unexpected-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,26]:unexpected-start-tag-implies-table-voodoo warning[26,27]:unexpected-character-implies-table-voodoo warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><rb><dd><plaintext>a
```

## prints {"mode":"beautify"}: code

```
<table><rb><dd><plaintext>a
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<table><rb><dd><plaintext>a
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,27] name="rb" name[8,10] content[11,27] startTag[7,11]
        childNodes: Element[11,27] name="dd" name[12,14] content[15,27] startTag[11,15]
          childNodes: Element[15,27] name="plaintext" name[16,25] content[26,27] startTag[15,26]
            childNodes: Text[26,27] value="a"
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,27] startTag[0,7]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-start-tag-implies-table-voodoo warning[7,11]:unexpected-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,26]:unexpected-start-tag-implies-table-voodoo warning[26,27]:unexpected-character-implies-table-voodoo warning[27,27]:expected-closing-tag-but-got-eof
```
