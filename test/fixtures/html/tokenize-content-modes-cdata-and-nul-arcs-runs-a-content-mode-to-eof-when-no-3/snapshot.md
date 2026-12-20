## tokenizes: tokens

```
open[0,8|1,7] text[8,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,11] name="script" name[1,7] content[8,11] startTag[0,8]
        childNodes: Text[8,11] value="abc"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[11,11]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<script>abc</script>
```

## prints {"mode":"copy"}: code

```
<script>abc
```
