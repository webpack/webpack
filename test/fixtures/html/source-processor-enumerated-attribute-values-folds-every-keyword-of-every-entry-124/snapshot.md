## tokenizes: tokens

```
attr[8,19|21,40|20,21|40,41]" open[0,42|1,7] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,42] name="button" name[1,7] content[42,42] startTag[0,42]
        attributes: Attribute[8,41] name="formenctype" value="multipart/form-data" name[8,19] value[21,40]
```

## parses: errors

```
warning[0,42]:expected-doctype-but-got-start-tag warning[42,42]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formenctype="multipart/form-data"></button>
```

## prints {"mode":"minify"}: code

```
<button formenctype=multipart/form-data></button>
```

## prints {"mode":"copy"}: code

```
<button formenctype="multipart/form-data">
```
