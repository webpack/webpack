## tokenizes: tokens

```
attr[6,13|15,34|14,15|34,35]" open[0,36|1,5] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="form" name[1,5] content[36,36] startTag[0,36]
        attributes: Attribute[6,35] name="enctype" value="MULTIPART/FORM-DATA" name[6,13] value[15,34]
```

## parses: errors

```
warning[0,36]:expected-doctype-but-got-start-tag warning[36,36]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form enctype="MULTIPART/FORM-DATA"></form>
```

## prints {"mode":"minify"}: code

```
<form enctype=multipart/form-data></form>
```

## prints {"mode":"copy"}: code

```
<form enctype="MULTIPART/FORM-DATA">
```
