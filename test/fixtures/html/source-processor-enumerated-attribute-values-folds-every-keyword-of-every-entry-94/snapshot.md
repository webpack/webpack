## tokenizes: tokens

```
attr[5,15|17,21|16,17|21,22]" open[0,23|1,4] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="div" name[1,4] content[23,23] startTag[0,23]
        attributes: Attribute[5,22] name="spellcheck" value="TRUE" name[5,15] value[17,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div spellcheck="TRUE"></div>
```

## prints {"mode":"minify"}: code

```
<div spellcheck=true></div>
```

## prints {"mode":"copy"}: code

```
<div spellcheck="TRUE">
```
