## tokenizes: tokens

```
attr[5,17|19,21|18,19|21,22]" open[0,23|1,4] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="div" name[1,4] content[23,23] startTag[0,23]
        attributes: Attribute[5,22] name="enterkeyhint" value="GO" name[5,17] value[19,21]
```

## parses: errors

```
warning[0,23]:expected-doctype-but-got-start-tag warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div enterkeyhint="GO"></div>
```

## prints {"mode":"minify"}: code

```
<div enterkeyhint=go></div>
```

## prints {"mode":"copy"}: code

```
<div enterkeyhint="GO">
```
