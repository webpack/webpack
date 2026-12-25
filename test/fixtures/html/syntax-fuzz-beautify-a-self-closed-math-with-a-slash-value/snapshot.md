## tokenizes: tokens

```
warning[6,7]:unexpected-solidus-in-tag attr[6,7|8,9] open[0,10|1,5] text[10,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="math" mathml name[1,5] content[10,11] startTag[0,10]
        attributes: Attribute[6,9] name="a" value="/" name[6,7] value[8,9]
        childNodes: Text[10,11] value="a"
```

## parses: errors

```
warning[6,7]:unexpected-solidus-in-tag warning[0,10]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math/a=/>a</math>
```

## prints {"mode":"copy"}: code

```
<math/a=/>a
```
