## tokenizes: tokens

```
text[0,1] open[1,12|2,11] text[12,17] end=17
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="x"
      childNodes[1]: Element[1,17] name="plaintext" name[2,11] content[12,17] startTag[1,12]
        childNodes: Text[12,17] value="&amp;"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
x<plaintext>&amp;
```

## parses {"options":{"fragmentContext":"tbody"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Text[0,1] value="x"
    childNodes[1]: Element[1,17] name="plaintext" name[2,11] content[12,17] startTag[1,12]
      childNodes: Text[12,17] value="&amp;"
```

## parses {"options":{"fragmentContext":"tbody"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,1]:unexpected-character-implies-table-voodoo warning[1,12]:unexpected-start-tag-implies-table-voodoo warning[12,13]:unexpected-character-implies-table-voodoo warning[13,14]:unexpected-character-implies-table-voodoo warning[14,15]:unexpected-character-implies-table-voodoo warning[15,16]:unexpected-character-implies-table-voodoo warning[16,17]:unexpected-character-implies-table-voodoo warning[17,17]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"tbody"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes[0]: Text[0,1] value=\"x\"\nchildNodes[1]: Element[1,17] name=\"plaintext\" name[2,11] content[12,17] startTag[1,12]\n  childNodes: Text[12,17] value=\"&amp;\""]}
```
