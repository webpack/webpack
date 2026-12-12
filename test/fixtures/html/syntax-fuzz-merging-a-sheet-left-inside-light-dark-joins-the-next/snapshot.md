## tokenizes: tokens

```
open[0,7|1,6] text[7,24] close[24,32|26,31] open[32,39|33,38] text[39,41] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,32] name="style" name[1,6] content[7,24] startTag[0,7] endTag[24,32]
        childNodes: Text[7,24] value="{a:light-dark(a,a"
      childNodes[1]: Element[32,41] name="style" name[33,38] content[39,41] startTag[32,39]
        childNodes: Text[39,41] value="{a"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[41,41]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<style>{a:light-dark(a,a</style><style>{a</style>
```

## prints {"mode":"copy"}: code

```
<style>{a:light-dark(a,a</style><style>{a
```
