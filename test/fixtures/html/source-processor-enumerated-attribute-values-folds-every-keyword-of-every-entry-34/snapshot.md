## tokenizes: tokens

```
attr[5,17|19,24|18,19|24,25]" open[0,26|1,4] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="div" name[1,4] content[26,26] startTag[0,26]
        attributes: Attribute[5,25] name="enterkeyhint" value="enter" name[5,17] value[19,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div enterkeyhint="enter"></div>
```

## prints {"mode":"minify"}: code

```
<div enterkeyhint=enter></div>
```

## prints {"mode":"copy"}: code

```
<div enterkeyhint="enter">
```
