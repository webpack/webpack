## tokenizes: tokens

```
attr[5,18|-1,-1] open[0,19|1,4] close[19,25|21,24] text[25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,25] name="div" name[1,4] content[19,19] startTag[0,19] endTag[19,25]
        attributes: Attribute[5,18] name="casesensitive" name[5,18]
      childNodes[1]: Text[25,26] value="\n"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div CaseSensitive></div>

```

## prints {"mode":"minify"}: code

```
<div casesensitive></div>

```
