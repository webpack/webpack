## tokenizes: tokens

```
attr[3,4|6,6|5,6|6,7]' open[0,9|1,2] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,9] name="a" name[1,2] content[9,9] startTag[0,9]
        attributes: Attribute[3,7] name="a" name[3,4] value[6,6]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[9,9]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a a=''></a>
```

## prints {"mode":"minify"}: code

```
<a a></a>
```

## prints {"mode":"copy"}: code

```
"<a a=''\r>"
```
