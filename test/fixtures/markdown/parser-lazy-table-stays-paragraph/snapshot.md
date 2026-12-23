## tokenizes: tokens

```
enter:list-unordered[0,32] enter:list-item[0,32] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,17] enter:data[4,17] exit:data[4,17] exit:chunk-text[4,17] enter:chunk-text[18,31] enter:data[18,31] exit:data[18,31] exit:chunk-text[18,31] exit:list-item[0,32] exit:list-unordered[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:block-quote[33,51] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] enter:block-quote-prefix[37,39] exit:block-quote-prefix[37,39] enter:chunk-text[39,44] enter:data[39,44] exit:data[39,44] exit:chunk-text[39,44] enter:chunk-text[45,50] enter:data[45,50] exit:data[45,50] exit:chunk-text[45,50] exit:block-quote[33,51] end=51
```

## parses: tree

```
Root[0,51]
  children[0]: List[0,32]
    children: ListItem[0,32]
      children: Paragraph[2,32]
        children[0]: Text[2,3] value="a"
        children[1]: Text[3,4] value="\n"
        children[2]: Text[4,17] value="| abc | def |"
        children[3]: Text[17,18] value="\n"
        children[4]: Text[18,31] value="| --- | --- |"
  children[1]: Blockquote[33,51]
    children: Paragraph[35,51]
      children[0]: Text[35,36] value="b"
      children[1]: Text[36,37] value="\n"
      children[2]: Text[39,44] value="| c |"
      children[3]: Text[44,45] value="\n"
      children[4]: Text[45,50] value="| - |"
```

## prints {"mode":"beautify"}: code

```
- a
  | abc | def |
  | --- | --- |

> b
> | c |
> | - |
```

## prints {"mode":"copy"}: code

```
- a
| abc | def |
| --- | --- |

> b
> | c |
| - |

```
