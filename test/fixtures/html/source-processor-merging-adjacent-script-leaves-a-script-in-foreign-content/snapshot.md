## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] text[13,16] close[16,25|18,24] open[25,33|26,32] text[33,36] close[36,45|38,44] close[45,51|47,50] end=51
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes[0]: Element[5,25] name="script" svg name[6,12] content[13,16] startTag[5,13] endTag[16,25]
          childNodes: Text[13,16] value="a()"
        childNodes[1]: Element[25,45] name="script" svg name[26,32] content[33,36] startTag[25,33] endTag[36,45]
          childNodes: Text[33,36] value="b()"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><script>a()</script><script>b()</script></svg>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<svg><script>a()</script><script>b()</script></svg>
```
