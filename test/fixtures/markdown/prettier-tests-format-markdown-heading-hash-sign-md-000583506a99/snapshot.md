## tokenizes: tokens

```
enter:atx-heading[0,24] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,23] enter:chunk-text[2,23] enter:data[2,23] exit:data[2,23] exit:chunk-text[2,23] exit:atx-heading-text[2,23] exit:atx-heading[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:atx-heading[25,31] enter:atx-heading-sequence[25,27] exit:atx-heading-sequence[25,27] enter:atx-heading-text[28,30] enter:chunk-text[28,30] enter:data[28,30] exit:data[28,30] exit:chunk-text[28,30] exit:atx-heading-text[28,30] exit:atx-heading[25,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:atx-heading[32,46] enter:atx-heading-sequence[32,34] exit:atx-heading-sequence[32,34] enter:atx-heading-text[35,45] enter:chunk-text[35,45] enter:data[35,45] exit:data[35,45] exit:chunk-text[35,45] exit:atx-heading-text[35,45] exit:atx-heading[32,46] end=46
```

## parses: tree

```
Root[0,46]
  children[0]: Heading[0,24] value=1
    children: Text[2,23] value="Programming languages"
  children[1]: Heading[25,31] value=2
    children: Text[28,30] value="C#"
  children[2]: Heading[32,46] value=2
    children: Text[35,45] value="JavaScript"
```

## prints {"mode":"beautify"}: code

```
# Programming languages

## C#

## JavaScript
```

## prints {"mode":"copy"}: code

```
# Programming languages

## C#

## JavaScript

```
