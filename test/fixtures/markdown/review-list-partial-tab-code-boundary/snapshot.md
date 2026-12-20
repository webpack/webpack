## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[1,13] enter:data[1,13] exit:data[1,13] exit:chunk-text[1,13] exit:list-item[0,14] exit:list-unordered[0,14] enter:paragraph[14,22] enter:chunk-text[14,21] enter:emphasis[14,21] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,20] enter:data[15,20] exit:data[15,20] exit:chunk-text[15,20] enter:attention-sequence[20,21] exit:attention-sequence[20,21] exit:emphasis[14,21] exit:chunk-text[14,21] exit:paragraph[14,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: List[0,14]
    children: ListItem[0,14]
      children: Code[1,14] value="*literal*\n" indented
  children[1]: Paragraph[14,22]
    children: Emphasis[14,21]
      children: Text[15,20] value="after"
```

## prints {"mode":"beautify"}: code

```
-     *literal*

*after*
```

## prints {"mode":"copy"}: code

```
-	  *literal*
*after*

```
