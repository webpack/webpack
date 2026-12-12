## tokenizes: tokens

```
attr[8,21|23,33|22,23|33,34]" open[0,35|1,7] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,35] name="script" name[1,7] content[35,35] startTag[0,35]
        attributes: Attribute[8,34] name="fetchpriority" value="ZzCustomZz" name[8,21] value[23,33]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag warning[35,35]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script fetchpriority="ZzCustomZz"></script>
```

## prints {"mode":"minify"}: code

```
<script fetchpriority=ZzCustomZz></script>
```

## prints {"mode":"copy"}: code

```
<script fetchpriority="ZzCustomZz">
```
