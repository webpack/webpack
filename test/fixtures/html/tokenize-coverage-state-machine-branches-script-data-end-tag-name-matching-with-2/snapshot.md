## tokenizes: tokens

```
open[0,8|1,7] text[8,9] warning[9,19]:end-tag-with-trailing-solidus close[9,19|11,17] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,19] name="script" name[1,7] content[8,19] startTag[0,8]
        childNodes: Text[8,9] value="a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[9,19]:end-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<script>a</script>
```

## prints {"mode":"copy"}: code

```
<script>a</script/>
```
