## tokenizes: tokens

```
enter:list-ordered[0,16] enter:list-item[0,16] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,11] enter:data[3,11] exit:data[3,11] exit:chunk-text[3,11] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] exit:list-item[0,16] exit:list-ordered[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: List[0,16] value=0 ordered
    children: ListItem[0,16]
      children: Blockquote[3,16]
        children: List[4,16] value=0 ordered
          children: ListItem[4,16]
            children: Html[7,16] value="<pre\n"
```

## prints {"mode":"beautify"}: code

```
0) > 0. <pre
   >
```

## prints {"mode":"copy"}: code

```
0) >0. <pre
   >
```
