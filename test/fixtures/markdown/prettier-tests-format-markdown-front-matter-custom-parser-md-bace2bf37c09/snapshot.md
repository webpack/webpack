## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,17] exit:data[0,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:list-unordered[18,50] enter:list-item[18,36] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,35] enter:data[20,35] exit:data[20,35] exit:chunk-text[20,35] exit:list-item[18,36] enter:list-item[36,50] enter:list-item-prefix[36,37] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[36,37] enter:chunk-text[38,49] enter:data[38,49] exit:data[38,49] exit:chunk-text[38,49] exit:list-item[36,50] exit:list-unordered[18,50] enter:thematic-break[50,54] exit:thematic-break[50,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,71] enter:chunk-text[55,70] enter:strong[55,62] enter:attention-sequence[55,57] exit:attention-sequence[55,57] enter:chunk-text[57,60] enter:data[57,60] exit:data[57,60] exit:chunk-text[57,60] enter:attention-sequence[60,62] exit:attention-sequence[60,62] exit:strong[55,62] enter:data[62,63] exit:data[62,63] enter:strong[63,70] enter:attention-sequence[63,65] exit:attention-sequence[63,65] enter:chunk-text[65,68] enter:data[65,68] exit:data[65,68] exit:chunk-text[65,68] enter:attention-sequence[68,70] exit:attention-sequence[68,70] exit:strong[63,70] exit:chunk-text[55,70] exit:paragraph[55,71] end=71
```

## parses: tree

```
Root[0,71]
  children[0]: Paragraph[0,18]
    children: Text[0,17] value="---mycustomparser"
  children[1]: List[18,50]
    children[0]: ListItem[18,36]
      children: Paragraph[20,36]
        children: Text[20,35] value="hello:    world"
    children[1]: ListItem[36,50]
      children: Code[38,50] value="    123\n" indented
  children[2]: ThematicBreak[50,54]
  children[3]: Paragraph[55,71]
    children[0]: Strong[55,62] underscore
      children: Text[57,60] value="123"
    children[1]: Text[62,63] value="\n"
    children[2]: Strong[63,70]
      children: Text[65,68] value="456"
```

## prints {"mode":"beautify"}: code

```
---mycustomparser

- hello:    world
-         123

***

__123__
**456**
```

## prints {"mode":"copy"}: code

```
---mycustomparser
- hello:    world
-         123
---

__123__
**456**

```
