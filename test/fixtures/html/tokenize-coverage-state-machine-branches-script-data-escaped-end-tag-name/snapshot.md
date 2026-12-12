## tokenizes: tokens

```
open[0,8|1,7] text[8,13] attr[22,25|-1,-1] warning[13,26]:end-tag-with-attributes close[13,26|15,21] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,26] name="script" name[1,7] content[8,26] startTag[0,8]
        childNodes: Text[8,13] value="<!-- "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[13,26]:end-tag-with-attributes
```

## prints {"mode":"beautify"}: code

```
<script><!-- </script>
```

## prints {"mode":"copy"}: code

```
<script><!-- </script foo>
```
