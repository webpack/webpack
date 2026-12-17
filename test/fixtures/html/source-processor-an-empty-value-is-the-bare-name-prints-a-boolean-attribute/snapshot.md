## tokenizes: tokens

```
attr[7,15|17,25|16,17|25,26]" attr[27,34|36,43|35,36|43,44]" open[0,45|1,6] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="input" selfClosing name[1,6] content[45,45] startTag[0,45]
        attributes[0]: Attribute[7,26] name="disabled" value="disabled" name[7,15] value[17,25]
        attributes[1]: Attribute[27,44] name="checked" value="CHECKED" name[27,34] value[36,43]
```

## parses: errors

```
warning[0,45]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input disabled="disabled" checked="CHECKED" />
```

## prints {"mode":"minify"}: code

```
<input disabled checked>
```

## prints {"mode":"copy"}: code

```
<input disabled="disabled" checked="CHECKED">
```
