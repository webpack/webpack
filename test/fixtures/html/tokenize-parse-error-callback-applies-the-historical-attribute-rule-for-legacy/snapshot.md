## tokenizes: tokens

```
attr[3,7|9,17|8,9|17,18]" open[0,19|1,2] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="a" name[1,2] content[19,19] startTag[0,19]
        attributes: Attribute[3,18] name="href" value="?x&amp=y" name[3,7] value[9,17]
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a href="?x&amp=y"></a>
```

## prints {"mode":"copy"}: code

```
<a href="?x&amp=y">
```
