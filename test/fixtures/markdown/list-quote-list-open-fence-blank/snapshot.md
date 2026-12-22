## tokenizes: tokens

```
enter:list-unordered[0,22] enter:list-item[0,22] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,6] exit:data[2,6] enter:data[6,9] exit:data[6,9] exit:chunk-text[2,9] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:chunk-text[16,21] enter:data[16,21] exit:data[16,21] exit:chunk-text[16,21] exit:list-item[0,22] exit:list-unordered[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: List[0,22]
    children: ListItem[0,22]
      children: Blockquote[2,22]
        children: List[4,22]
          children: ListItem[4,22]
            children: Code[6,22] value="\na\n"
```

## prints {"mode":"beautify"}: code

````
- > - ```
  >   
  >   a
  >   ```
````

## prints {"mode":"copy"}: code

````
- > - ```
  >
  >   a

````
