## tokenizes: tokens

```
attr[5,15|17,22|16,17|22,23]" open[0,24|1,4] end=24
```

## parses: tree

```
Document[0,24]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="div" name[1,4] content[24,24] startTag[0,24]
        attributes: Attribute[5,23] name="spellcheck" value="FALSE" name[5,15] value[17,22]
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div spellcheck="FALSE"></div>
```

## prints {"mode":"minify"}: code

```
<div spellcheck=false></div>
```

## prints {"mode":"copy"}: code

```
<div spellcheck="FALSE">
```
