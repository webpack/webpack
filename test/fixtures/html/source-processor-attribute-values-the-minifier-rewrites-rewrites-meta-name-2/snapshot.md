## tokenizes: tokens

```
attr[6,10|11,19] attr[20,27|29,69|28,29|69,70]' open[0,71|1,5] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,71] name="meta" selfClosing name[1,5] content[71,71] startTag[0,71]
        attributes[0]: Attribute[6,19] name="name" value="viewport" name[6,10] value[11,19]
        attributes[1]: Attribute[20,70] name="content" value=" width = device-width , initial-scale=1 " name[20,27] value[29,69]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,71]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<meta name="viewport" content=" width = device-width , initial-scale=1 " />
```

## prints {"mode":"minify"}: code

```
<meta name=viewport content="width=device-width,initial-scale=1">
```

## prints {"mode":"copy"}: code

```
<meta name=viewport content=' width = device-width , initial-scale=1 '>
```
