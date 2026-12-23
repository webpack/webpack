## tokenizes: tokens

```
enter:block-quote[0,20] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] exit:block-quote[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-unordered[21,41] enter:list-item[21,41] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] exit:list-item[21,41] exit:list-unordered[21,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Blockquote[0,20]
    children: Paragraph[2,20]
      children[0]: Text[2,5] value="|a|"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[8,11] value="|-|"
      children[3]: Text[11,12] value="\n"
      children[4]: Text[14,17] value="|b|"
      children[5]: Text[17,18] value="\n"
      children[6]: Text[18,19] value="c"
  children[1]: List[21,41]
    children: ListItem[21,41]
      children: Paragraph[23,41]
        children[0]: Text[23,26] value="|a|"
        children[1]: Text[26,27] value="\n"
        children[2]: Text[29,32] value="|-|"
        children[3]: Text[32,33] value="\n"
        children[4]: Text[35,38] value="|b|"
        children[5]: Text[38,39] value="\n"
        children[6]: Text[39,40] value="d"
```

## prints {"mode":"beautify"}: code

```
> |a|
> |-|
> |b|
> c

- |a|
  |-|
  |b|
  d
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a |
> | --- |
> | b |

c

- | a |
  | --- |
  | b |

d
```

## prints {"mode":"copy"}: code

```
> |a|
> |-|
> |b|
c

- |a|
  |-|
  |b|
d

```
