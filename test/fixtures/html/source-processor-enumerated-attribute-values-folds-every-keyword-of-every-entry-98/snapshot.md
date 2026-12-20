## tokenizes: tokens

```
attr[5,15|17,27|16,17|27,28]" open[0,29|1,4] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="div" name[1,4] content[29,29] startTag[0,29]
        attributes: Attribute[5,28] name="spellcheck" value="ZzCustomZz" name[5,15] value[17,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div spellcheck="ZzCustomZz"></div>
```

## prints {"mode":"minify"}: code

```
<div spellcheck=ZzCustomZz></div>
```

## prints {"mode":"copy"}: code

```
<div spellcheck="ZzCustomZz">
```
