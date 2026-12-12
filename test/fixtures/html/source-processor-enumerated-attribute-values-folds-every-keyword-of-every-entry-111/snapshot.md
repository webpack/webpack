## tokenizes: tokens

```
attr[7,18|20,35|19,20|35,36]" open[0,37|1,6] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="audio" name[1,6] content[37,37] startTag[0,37]
        attributes: Attribute[7,36] name="crossorigin" value="USE-CREDENTIALS" name[7,18] value[20,35]
```

## parses: errors

```
warning[0,37]:expected-doctype-but-got-start-tag warning[37,37]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<audio crossorigin="USE-CREDENTIALS"></audio>
```

## prints {"mode":"minify"}: code

```
<audio crossorigin=use-credentials></audio>
```

## prints {"mode":"copy"}: code

```
<audio crossorigin="USE-CREDENTIALS">
```
