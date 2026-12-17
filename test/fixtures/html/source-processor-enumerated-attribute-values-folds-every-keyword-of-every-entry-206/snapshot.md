## tokenizes: tokens

```
attr[7,18|20,39|19,20|39,40]" open[0,41|1,6] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="input" selfClosing name[1,6] content[41,41] startTag[0,41]
        attributes: Attribute[7,40] name="formenctype" value="MULTIPART/FORM-DATA" name[7,18] value[20,39]
```

## parses: errors

```
warning[0,41]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input formenctype="MULTIPART/FORM-DATA" />
```

## prints {"mode":"minify"}: code

```
<input formenctype=multipart/form-data>
```

## prints {"mode":"copy"}: code

```
<input formenctype="MULTIPART/FORM-DATA">
```
