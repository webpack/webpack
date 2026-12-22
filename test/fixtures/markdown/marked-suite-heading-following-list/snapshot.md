## tokenizes: tokens

```
enter:atx-heading[0,9] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,8] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] exit:atx-heading-text[2,8] exit:atx-heading[0,9] enter:atx-heading[9,19] enter:atx-heading-sequence[9,11] exit:atx-heading-sequence[9,11] enter:atx-heading-text[12,18] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] exit:atx-heading-text[12,18] exit:atx-heading[9,19] enter:atx-heading[19,30] enter:atx-heading-sequence[19,22] exit:atx-heading-sequence[19,22] enter:atx-heading-text[23,29] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] exit:atx-heading-text[23,29] exit:atx-heading[19,30] enter:list-unordered[30,52] enter:list-item[30,40] enter:list-item-prefix[30,31] enter:list-item-marker[30,31] exit:list-item-marker[30,31] exit:list-item-prefix[30,31] enter:chunk-text[32,39] enter:data[32,39] exit:data[32,39] exit:chunk-text[32,39] exit:list-item[30,40] enter:list-item[40,52] enter:list-item-prefix[40,41] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[40,41] enter:chunk-text[42,51] enter:data[42,51] exit:data[42,51] exit:chunk-text[42,51] exit:list-item[40,52] exit:list-unordered[30,52] enter:atx-heading[52,63] enter:atx-heading-sequence[52,55] exit:atx-heading-sequence[52,55] enter:atx-heading-text[56,62] enter:chunk-text[56,62] enter:data[56,62] exit:data[56,62] exit:chunk-text[56,62] exit:atx-heading-text[56,62] exit:atx-heading[52,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Heading[0,9] value=1
    children: Text[2,8] value="level1"
  children[1]: Heading[9,19] value=2
    children: Text[12,18] value="level2"
  children[2]: Heading[19,30] value=3
    children: Text[23,29] value="level3"
  children[3]: List[30,52]
    children[0]: ListItem[30,40]
      children: Paragraph[32,40]
        children: Text[32,39] value="foo=bar"
    children[1]: ListItem[40,52]
      children: Paragraph[42,52]
        children: Text[42,51] value="foo2=bar2"
  children[4]: Heading[52,63] value=3
    children: Text[56,62] value="level3"
```

## prints {"mode":"beautify"}: code

```
# level1

## level2

### level3

- foo=bar
- foo2=bar2

### level3
```

## prints {"mode":"copy"}: code

```
# level1
## level2
### level3
- foo=bar
- foo2=bar2
### level3

```
