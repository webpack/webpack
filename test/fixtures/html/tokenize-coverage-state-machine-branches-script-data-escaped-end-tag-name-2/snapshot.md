## tokenizes: tokens

```
open[0,8|1,7] text[8,13] warning[13,23]:end-tag-with-trailing-solidus close[13,23|15,21] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,23] name="script" name[1,7] content[8,23] startTag[0,8]
        childNodes: Text[8,13] value="<!-- "
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[13,23]:end-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<script><!-- </script>
```

## prints {"mode":"copy"}: code

```
<script><!-- </script/>
```
