## tokenizes: tokens

```
enter:list-unordered[0,24] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] exit:list-item[0,14] enter:list-item[14,24] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:list-item[14,24] exit:list-unordered[0,24] enter:thematic-break[24,30] exit:thematic-break[24,30] enter:paragraph[30,41] enter:chunk-text[30,40] enter:data[30,40] exit:data[30,40] exit:chunk-text[30,40] exit:paragraph[30,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: List[0,24]
    children[0]: ListItem[0,14]
      children: Paragraph[2,14]
        children[0]: Text[2,7] value="hello"
        children[1]: Text[7,8] value="\n"
        children[2]: Text[8,13] value="world"
    children[1]: ListItem[14,24]
      children: Paragraph[16,24]
        children[0]: Text[16,19] value="how"
        children[1]: Text[19,20] value="\n"
        children[2]: Text[20,23] value="are"
  children[1]: ThematicBreak[24,30]
  children[2]: Paragraph[30,41]
    children: Text[30,40] value="you today?"
```

## prints {"mode":"beautify"}: code

```
* hello
  world
* how
  are

***

you today?
```

## prints {"mode":"copy"}: code

```
* hello
world
* how
are
* * *
you today?

```
