## tokenizes: tokens

```
attr[6,17|19,28|18,19|28,29]" open[0,30|1,5] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="link" selfClosing name[1,5] content[30,30] startTag[0,30]
        attributes: Attribute[6,29] name="crossorigin" value="anonymous" name[6,17] value[19,28]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link crossorigin="anonymous" />
```

## prints {"mode":"minify"}: code

```
<link crossorigin=anonymous>
```

## prints {"mode":"copy"}: code

```
<link crossorigin="anonymous">
```
