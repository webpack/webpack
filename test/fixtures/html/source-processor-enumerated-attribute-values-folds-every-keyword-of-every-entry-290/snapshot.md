## tokenizes: tokens

```
attr[8,21|23,26|22,23|26,27]" open[0,28|1,7] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,28] name="script" name[1,7] content[28,28] startTag[0,28]
        attributes: Attribute[8,27] name="fetchpriority" value="low" name[8,21] value[23,26]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[28,28]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script fetchpriority="low"></script>
```

## prints {"mode":"minify"}: code

```
<script fetchpriority=low></script>
```

## prints {"mode":"copy"}: code

```
<script fetchpriority="low">
```
