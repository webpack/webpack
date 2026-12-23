## tokenizes: tokens

```
enter:list-unordered[0,68] enter:list-item[0,68] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,21] enter:data[2,18] exit:data[2,18] enter:data[18,21] exit:data[18,21] exit:chunk-text[2,21] enter:chunk-text[24,31] enter:data[24,31] exit:data[24,31] exit:chunk-text[24,31] enter:chunk-text[34,37] enter:data[34,37] exit:data[34,37] exit:chunk-text[34,37] enter:chunk-text[40,67] enter:data[40,67] exit:data[40,67] exit:chunk-text[40,67] exit:list-item[0,68] exit:list-unordered[0,68] end=68
```

## parses: tree

```
Root[0,68]
  children: List[0,68]
    children: ListItem[0,68]
      children[0]: Paragraph[2,22]
        children: Text[2,21] value="Item definition [it"
      children[1]: Code[24,38] name="rust" lang[27,31]
      children[2]: Paragraph[40,68]
        children: Text[40,67] value="stuff](https://example.com)"
```

## prints {"mode":"beautify"}: code

````
- Item definition [it
  ```rust
  ```
  stuff](https://example.com)
````

## prints {"mode":"copy"}: code

````
- Item definition [it
  ```rust
  ```
  stuff](https://example.com)

````
