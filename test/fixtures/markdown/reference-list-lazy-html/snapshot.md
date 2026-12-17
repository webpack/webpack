## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,10] enter:list-item[6,10] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] exit:list-item[6,10] exit:list-unordered[6,10] exit:list-item[0,10] exit:list-unordered[0,10] enter:html-flow[10,15] exit:html-flow[10,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-unordered[16,34] enter:list-item[16,34] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] enter:list-unordered[22,34] enter:list-item[22,34] enter:list-item-prefix[22,23] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[22,23] enter:chunk-text[24,33] enter:data[24,33] exit:data[24,33] exit:chunk-text[24,33] exit:list-item[22,34] exit:list-unordered[22,34] exit:list-item[16,34] exit:list-unordered[16,34] enter:html-flow[34,39] exit:html-flow[34,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:list-unordered[40,50] enter:list-item[40,50] enter:list-item-prefix[40,41] enter:list-item-marker[40,41] exit:list-item-marker[40,41] exit:list-item-prefix[40,41] enter:chunk-text[42,43] enter:data[42,43] exit:data[42,43] exit:chunk-text[42,43] enter:list-unordered[46,50] enter:list-item[46,50] enter:list-item-prefix[46,47] enter:list-item-marker[46,47] exit:list-item-marker[46,47] exit:list-item-prefix[46,47] enter:chunk-text[48,49] enter:data[48,49] exit:data[48,49] exit:chunk-text[48,49] exit:list-item[46,50] exit:list-unordered[46,50] exit:list-item[40,50] exit:list-unordered[40,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:html-flow[51,56] exit:html-flow[51,56] end=56
```

## parses: tree

```
Root[0,56]
  children[0]: List[0,34] spread
    children[0]: ListItem[0,15]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,15]
        children: ListItem[6,15]
          children: Paragraph[8,15]
            children[0]: Text[8,9] value="b"
            children[1]: Text[9,10] value="\n"
            children[2]: Html[10,14] value="</x>"
    children[1]: ListItem[16,34]
      children[0]: Paragraph[18,20]
        children: Text[18,19] value="a"
      children[1]: List[22,34]
        children: ListItem[22,34]
          children: Heading[24,34] value=1
            children: Text[26,33] value="heading"
  children[1]: Html[34,39] value="</x>\n"
  children[2]: List[40,50]
    children: ListItem[40,50]
      children[0]: Paragraph[42,44]
        children: Text[42,43] value="a"
      children[1]: List[46,50]
        children: ListItem[46,50]
          children: Paragraph[48,50]
            children: Text[48,49] value="b"
  children[3]: Html[51,56] value="</x>\n"
```

## prints {"mode":"beautify"}: code

```
- a
  - b
</x>

- a
  - # heading

</x>

- a
  - b

</x>

```

## prints {"mode":"copy"}: code

```
- a
  - b
</x>

- a
  - # heading
</x>

- a
  - b

</x>

```
