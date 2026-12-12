## tokenizes: tokens

```
attr[5,20|22,36|21,22|36,37]" open[0,38|1,4] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="div" name[1,4] content[38,38] startTag[0,38]
        attributes: Attribute[5,37] name="contenteditable" value="plaintext-only" name[5,20] value[22,36]
```

## parses: errors

```
warning[0,38]:expected-doctype-but-got-start-tag warning[38,38]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div contenteditable="plaintext-only"></div>
```

## prints {"mode":"minify"}: code

```
<div contenteditable=plaintext-only></div>
```

## prints {"mode":"copy"}: code

```
<div contenteditable="plaintext-only">
```
