## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:list-unordered[20,44] enter:list-item[20,44] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,43] enter:data[22,43] exit:data[22,43] exit:chunk-text[22,43] exit:list-item[20,44] exit:list-unordered[20,44] enter:line-ending-blank[44,46] exit:line-ending-blank[44,46] enter:paragraph[46,65] enter:chunk-text[46,64] enter:data[46,64] exit:data[46,64] exit:chunk-text[46,64] exit:paragraph[46,65] enter:line-ending-blank[65,67] exit:line-ending-blank[65,67] enter:list-unordered[67,84] enter:list-item[67,84] enter:list-item-prefix[67,68] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[67,68] enter:chunk-text[69,83] enter:data[69,83] exit:data[69,83] exit:chunk-text[69,83] exit:list-item[67,84] exit:list-unordered[67,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="By taking it apart"
  children[1]: List[20,44]
    children: ListItem[20,44]
      children: Paragraph[22,44]
        children: Text[22,43] value="alternative solutions"
  children[2]: Paragraph[46,65]
    children: Text[46,64] value="Repeatedly solving"
  children[3]: List[67,84]
    children: ListItem[67,84]
      children: Paragraph[69,84]
        children: Text[69,83] value="how techniques"
```

## prints {"mode":"beautify"}: code

```
By taking it apart

- alternative solutions

Repeatedly solving

- how techniques
```

## prints {"mode":"copy"}: code

```
By taking it apart

- alternative solutions
	
Repeatedly solving
	
- how techniques

```
