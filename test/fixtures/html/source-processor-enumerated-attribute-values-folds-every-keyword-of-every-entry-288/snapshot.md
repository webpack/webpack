## tokenizes: tokens

```
attr[8,21|23,27|22,23|27,28]" open[0,29|1,7] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,29] name="script" name[1,7] content[29,29] startTag[0,29]
        attributes: Attribute[8,28] name="fetchpriority" value="high" name[8,21] value[23,27]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag warning[29,29]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script fetchpriority="high"></script>
```

## prints {"mode":"minify"}: code

```
<script fetchpriority=high></script>
```

## prints {"mode":"copy"}: code

```
<script fetchpriority="high">
```
