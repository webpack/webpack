## tokenizes: tokens

```
attr[6,10|11,19] attr[20,27|29,51|28,29|51,52]' open[0,53|1,5] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,53] name="meta" selfClosing name[1,5] content[53,53] startTag[0,53]
        attributes[0]: Attribute[6,19] name="name" value="viewport" name[6,10] value[11,19]
        attributes[1]: Attribute[20,52] name="content" value=" width = device-width " name[20,27] value[29,51]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,53]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta name="viewport" content=" width = device-width " />
```

## prints {"mode":"minify"}: code

```
<meta name=viewport content="width=device-width">
```

## prints {"mode":"minify","transforms":{"normalizeListAttributes":false}}: code

```
<meta name=viewport content=' width = device-width '>
```

## prints {"mode":"copy"}: code

```
<meta name=viewport content=' width = device-width '>
```
