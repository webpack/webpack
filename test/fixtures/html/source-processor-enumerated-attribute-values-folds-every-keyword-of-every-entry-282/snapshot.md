## tokenizes: tokens

```
attr[8,19|21,30|20,21|30,31]" open[0,32|1,7] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,32] name="script" name[1,7] content[32,32] startTag[0,32]
        attributes: Attribute[8,31] name="crossorigin" value="ANONYMOUS" name[8,19] value[21,30]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag warning[32,32]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script crossorigin="ANONYMOUS"></script>
```

## prints {"mode":"minify"}: code

```
<script crossorigin=anonymous></script>
```

## prints {"mode":"copy"}: code

```
<script crossorigin="ANONYMOUS">
```
