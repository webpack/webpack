## tokenizes: tokens

```
enter:list-unordered[0,79] enter:list-item[0,79] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,20] enter:data[2,20] exit:data[2,20] exit:chunk-text[2,20] enter:chunk-text[23,38] enter:data[23,38] exit:data[23,38] exit:chunk-text[23,38] enter:chunk-text[41,54] enter:data[41,54] exit:data[41,54] exit:chunk-text[41,54] enter:chunk-text[57,60] enter:data[57,60] exit:data[57,60] exit:chunk-text[57,60] enter:chunk-text[63,78] enter:strong[63,78] enter:attention-sequence[63,65] exit:attention-sequence[63,65] enter:chunk-text[65,76] enter:strong[65,76] enter:attention-sequence[65,67] exit:attention-sequence[65,67] enter:chunk-text[67,74] enter:data[67,74] exit:data[67,74] exit:chunk-text[67,74] enter:attention-sequence[74,76] exit:attention-sequence[74,76] exit:strong[65,76] exit:chunk-text[65,76] enter:attention-sequence[76,78] exit:attention-sequence[76,78] exit:strong[63,78] exit:chunk-text[63,78] exit:list-item[0,79] exit:list-unordered[0,79] end=79
```

## parses: tree

```
Root[0,79]
  children: List[0,79]
    children: ListItem[0,79]
      children[0]: Code[2,61] name="****literal****" value="****literal****\n* [text](url)\n" lang[5,20]
      children[1]: Paragraph[63,79]
        children: Strong[63,78]
          children: Strong[65,76]
            children: Text[67,74] value="outside"
```

## prints {"mode":"beautify"}: code

````
- ```****literal****
  ****literal****
  * [text](url)
  ```
  ****outside****
````

## prints {"mode":"copy"}: code

````
- ```****literal****
  ****literal****
  * [text](url)
  ```
  ****outside****

````
