## tokenizes: tokens

```
attr[6,19|21,25|20,21|25,26]" open[0,27|1,5] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,27] name="link" selfClosing name[1,5] content[27,27] startTag[0,27]
        attributes: Attribute[6,26] name="fetchpriority" value="HIGH" name[6,19] value[21,25]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<link fetchpriority="HIGH" />
```

## prints {"mode":"minify"}: code

```
<link fetchpriority=high>
```

## prints {"mode":"copy"}: code

```
<link fetchpriority="HIGH">
```
