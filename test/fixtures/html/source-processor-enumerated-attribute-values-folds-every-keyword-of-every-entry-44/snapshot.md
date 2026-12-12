## tokenizes: tokens

```
attr[5,17|19,25|18,19|25,26]" open[0,27|1,4] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="div" name[1,4] content[27,27] startTag[0,27]
        attributes: Attribute[5,26] name="enterkeyhint" value="search" name[5,17] value[19,25]
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div enterkeyhint="search"></div>
```

## prints {"mode":"minify"}: code

```
<div enterkeyhint=search></div>
```

## prints {"mode":"copy"}: code

```
<div enterkeyhint="search">
```
