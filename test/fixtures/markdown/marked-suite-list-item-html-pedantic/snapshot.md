## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-unordered[1,38] enter:list-item[1,38] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:chunk-text[9,17] enter:html-text[9,17] exit:html-text[9,17] exit:chunk-text[9,17] enter:chunk-text[20,25] enter:emphasis[20,25] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:attention-sequence[24,25] exit:attention-sequence[24,25] exit:emphasis[20,25] exit:chunk-text[20,25] enter:chunk-text[28,37] enter:html-text[28,37] exit:html-text[28,37] exit:chunk-text[28,37] exit:list-item[1,38] exit:list-unordered[1,38] end=38
```

## parses: tree

```
Root[0,38]
  children: List[1,38]
    children: ListItem[1,38]
      children: Paragraph[3,38]
        children[0]: Text[3,6] value="foo"
        children[1]: Text[6,7] value="\n"
        children[2]: Html[9,17] value="<custom>"
        children[3]: Text[17,18] value="\n"
        children[4]: Emphasis[20,25]
          children: Text[21,24] value="bar"
        children[5]: Text[25,26] value="\n"
        children[6]: Html[28,37] value="</custom>"
```

## prints {"mode":"beautify"}: code

```
- foo
  <custom>
  *bar*
  </custom>

```

## prints {"mode":"copy"}: code

```

- foo
  <custom>
  *bar*
  </custom>

```
