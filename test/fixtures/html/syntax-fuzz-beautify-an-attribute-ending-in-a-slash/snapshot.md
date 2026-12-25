## tokenizes: tokens

```
warning[10,11]:absence-of-digits-in-numeric-character-reference attr[6,7|8,11] open[0,12|1,5] warning[13,13]:eof-before-tag-name text[12,13] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="math" mathml name[1,5] content[12,13] startTag[0,12]
        attributes: Attribute[6,11] name="a" value="&#/" name[6,7] value[8,11]
        childNodes: Text[12,13] value="<"
```

## parses: errors

```
warning[10,11]:absence-of-digits-in-numeric-character-reference warning[0,12]:expected-doctype-but-got-start-tag warning[13,13]:eof-before-tag-name warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math
a=&#/>&lt;</math>
```

## prints {"mode":"minify"}: code

```
<math a=&#/><</math>
```

## prints {"mode":"copy"}: code

```
<math
a=&#/><
```
