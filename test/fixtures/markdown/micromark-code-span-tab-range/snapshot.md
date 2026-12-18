## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,10] enter:line-ending-blank[10,12] exit:line-ending-blank[10,12] enter:list-ordered[12,28] enter:list-item[12,28] enter:list-item-prefix[12,14] enter:list-item-value[12,13] exit:list-item-value[12,13] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[12,14] enter:chunk-text[15,17] enter:data[15,16] exit:data[15,16] enter:data[16,17] exit:data[16,17] exit:chunk-text[15,17] enter:chunk-text[22,26] enter:data[22,25] exit:data[22,25] enter:data[25,26] exit:data[25,26] exit:chunk-text[22,26] exit:list-item[12,28] exit:list-ordered[12,28] enter:line-ending-blank[28,30] exit:line-ending-blank[28,30] enter:paragraph[30,38] enter:chunk-text[30,36] enter:data[30,36] exit:data[30,36] exit:chunk-text[30,36] exit:paragraph[30,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Paragraph[0,10]
    children: Text[0,8] value="prefix😀"
  children[1]: List[12,28] value=1 ordered
    children: ListItem[12,28]
      children: Paragraph[15,28]
        children: InlineCode[15,26] value="a b"
  children[2]: Paragraph[30,38]
    children: Text[30,36] value="suffix"
```

## prints {"mode":"beautify"}: code

```
prefix😀

1. `a b`

suffix
```

## prints {"mode":"copy"}: code

```
prefix😀\r
\r
1. `a\r
    	b`\r
\r
suffix\r

```
