## tokenizes: tokens

```
length 1009, sha256 44c75357af986406
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:list-unordered[7,31] enter:list-item[7,31] enter:list-item-prefix[8,9] enter:li
…
a[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:list-item[25,31] exit:list-unordered[25,31] exit:list-item[17,31] exit:list-unordered[17,31] exit:list-item[7,31] exit:list-unordered[7,31] end=31
```

## parses: tree

```
length 527, sha256 4161c413e3ba7b08
Root[0,31]
  children[0]: Paragraph[0,7]
    children: Text[0,6] value="BEFORE"
  children[1]: List[7,31]
    children: ListItem[7,31]
      children[0]: Paragraph[10,14]
        children: Text[10,13]
…
   children: Text[19,22] value="bar"
          children[1]: List[25,31]
            children: ListItem[25,31]
              children: Paragraph[27,31]
                children: Text[27,30] value="baz"
```

## prints {"mode":"beautify"}: code

```
BEFORE

- foo
  - bar
    - baz
```

## prints {"mode":"copy"}: code

```
BEFORE
 - foo
   - bar
	 - baz

```

## parses {"entry":"tokenize","pos":7}: tokens

```
length 894, sha256 d36dfd05cbacf11d
enter:list-unordered[7,31] enter:list-item[7,31] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,13] enter:data[10,13]
…
a[27,30] exit:data[27,30] exit:chunk-text[27,30] exit:list-item[25,31] exit:list-unordered[25,31] exit:list-item[17,31] exit:list-unordered[17,31] exit:list-item[7,31] exit:list-unordered[7,31] end=31
```
