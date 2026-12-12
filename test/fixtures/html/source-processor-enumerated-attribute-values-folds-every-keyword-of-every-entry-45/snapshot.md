## tokenizes: tokens

```
attr[5,17|19,23|18,19|23,24]" open[0,25|1,4] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="div" name[1,4] content[25,25] startTag[0,25]
        attributes: Attribute[5,24] name="enterkeyhint" value="SEND" name[5,17] value[19,23]
```

## parses: errors

```
warning[0,25]:expected-doctype-but-got-start-tag warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div enterkeyhint="SEND"></div>
```

## prints {"mode":"minify"}: code

```
<div enterkeyhint=send></div>
```

## prints {"mode":"copy"}: code

```
<div enterkeyhint="SEND">
```
