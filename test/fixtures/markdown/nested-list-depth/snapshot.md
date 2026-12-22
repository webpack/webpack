## tokenizes: tokens

```
length 1766, sha256 3f1cb3bcb07c13d3
enter:list-unordered[0,54] enter:list-item[0,54] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exi
…
] exit:list-item[24,54] exit:list-unordered[24,54] exit:list-item[14,54] exit:list-unordered[14,54] exit:list-item[6,54] exit:list-unordered[6,54] exit:list-item[0,54] exit:list-unordered[0,54] end=54
```

## parses: tree

```
length 1031, sha256 11d96033f2f3d19c
Root[0,54]
  children: List[0,54]
    children: ListItem[0,54]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,54]
        children: ListItem[6,54]
  
…
             children[1]: List[50,54]
                        children: ListItem[50,54]
                          children: Paragraph[52,54]
                            children: Text[52,53] value="a"
```

## prints {"mode":"beautify"}: code

```
- a
  - a
    - a
      - a
        - a
          - a
```

## prints {"mode":"copy"}: code

```
- a
  - a
    - a
      - a
        - a
          - a

```
