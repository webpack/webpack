## tokenizes: tokens

```
attr[3,5|-1,-1] attr[6,8|-1,-1] open[0,9|1,2] end=9
```

## parses: tree

```
Document[0,9]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,9] name="a" name[1,2] content[9,9] startTag[0,9]
        attributes[0]: Attribute[3,5] name="bc" name[3,5]
        attributes[1]: Attribute[6,8] name="de" name[6,8]
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[9,9]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a bc de></a>
```

## prints {"mode":"copy"}: code

```
<a bc de>
```
