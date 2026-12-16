## tokenizes: tokens

```
attr[7,11|12,16] open[0,17|1,6] attr[24,28|29,37] attr[38,45|-1,-1] open[17,46|18,23] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="input" selfClosing name[1,6] content[17,17] startTag[0,17]
        attributes: Attribute[7,16] name="type" value="text" name[7,11] value[12,16]
      childNodes[1]: Element[17,46] name="input" selfClosing name[18,23] content[46,46] startTag[17,46]
        attributes[0]: Attribute[24,37] name="type" value="checkbox" name[24,28] value[29,37]
        attributes[1]: Attribute[38,45] name="checked" name[38,45]
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text" /><input type="checkbox" checked />
```

## prints {"mode":"minify","removeRedundantAttributes":"all","sortAttributes":true}: code

```
<input><input checked type=checkbox>
```

## prints {"mode":"minify"}: code

```
<input type=text><input type=checkbox checked>
```

## prints {"mode":"copy"}: code

```
<input type=text><input type=checkbox checked>
```
