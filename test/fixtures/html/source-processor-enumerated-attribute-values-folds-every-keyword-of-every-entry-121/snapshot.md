## tokenizes: tokens

```
attr[8,19|21,54|20,21|54,55]" open[0,56|1,7] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="button" name[1,7] content[56,56] startTag[0,56]
        attributes: Attribute[8,55] name="formenctype" value="APPLICATION/X-WWW-FORM-URLENCODED" name[8,19] value[21,54]
```

## parses: errors

```
warning[0,56]:expected-doctype-but-got-start-tag warning[56,56]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button formenctype="APPLICATION/X-WWW-FORM-URLENCODED"></button>
```

## prints {"mode":"minify"}: code

```
<button formenctype=application/x-www-form-urlencoded></button>
```

## prints {"mode":"copy"}: code

```
<button formenctype="APPLICATION/X-WWW-FORM-URLENCODED">
```
