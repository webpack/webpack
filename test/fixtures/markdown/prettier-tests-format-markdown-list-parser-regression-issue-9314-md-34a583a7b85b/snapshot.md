## tokenizes: tokens

```
enter:atx-heading[0,15] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,14] enter:chunk-text[2,14] enter:data[2,14] exit:data[2,14] exit:chunk-text[2,14] exit:atx-heading-text[2,14] exit:atx-heading[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:list-unordered[16,18] enter:list-item[16,18] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] exit:list-item[16,18] exit:list-unordered[16,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:thematic-break[19,23] exit:thematic-break[19,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Heading[0,15] value=1
    children: Text[2,14] value="Bibliography"
  children[1]: List[16,18]
    children: ListItem[16,18]
  children[2]: ThematicBreak[19,23]
```

## prints {"mode":"beautify"}: code

```
# Bibliography

- 

***
```

## prints {"mode":"copy"}: code

```
# Bibliography

-

---

```
