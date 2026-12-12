## tokenizes: tokens

```
attr[6,13|15,48|14,15|48,49]" open[0,50|1,5] end=50
```

## parses: tree

```
Document[0,50]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="form" name[1,5] content[50,50] startTag[0,50]
        attributes: Attribute[6,49] name="enctype" value="application/x-www-form-urlencoded" name[6,13] value[15,48]
```

## parses: errors

```
warning[0,50]:expected-doctype-but-got-start-tag warning[50,50]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form enctype="application/x-www-form-urlencoded"></form>
```

## prints {"mode":"minify"}: code

```
<form enctype=application/x-www-form-urlencoded></form>
```

## prints {"mode":"copy"}: code

```
<form enctype="application/x-www-form-urlencoded">
```
