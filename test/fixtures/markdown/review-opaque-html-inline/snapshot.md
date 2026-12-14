## tokenizes: tokens

```
enter:list-unordered[0,69] enter:list-item[0,69] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,22] enter:data[2,22] exit:data[2,22] exit:chunk-text[2,22] enter:chunk-text[25,40] enter:data[25,40] exit:data[25,40] exit:chunk-text[25,40] enter:chunk-text[43,49] enter:data[43,49] exit:data[43,49] exit:chunk-text[43,49] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:chunk-text[53,68] enter:strong[53,68] enter:attention-sequence[53,55] exit:attention-sequence[53,55] enter:chunk-text[55,66] enter:strong[55,66] enter:attention-sequence[55,57] exit:attention-sequence[55,57] enter:chunk-text[57,64] enter:data[57,64] exit:data[57,64] exit:chunk-text[57,64] enter:attention-sequence[64,66] exit:attention-sequence[64,66] exit:strong[55,66] exit:chunk-text[55,66] enter:attention-sequence[66,68] exit:attention-sequence[66,68] exit:strong[53,68] exit:chunk-text[53,68] exit:list-item[0,69] exit:list-unordered[0,69] end=69
```

## parses: tree

```
Root[0,69]
  children: List[0,69]
    children: ListItem[0,69] spread
      children[0]: Html[2,50] value="<div>****literal****\n****literal****\n</div>\n"
      children[1]: Paragraph[53,69]
        children: Strong[53,68]
          children: Strong[55,66]
            children: Text[57,64] value="outside"
```

## prints {"mode":"beautify"}: code

```
- <div>****literal****
  ****literal****
  </div>
  
  ****outside****

```

## prints {"mode":"copy"}: code

```
- <div>****literal****
  ****literal****
  </div>

  ****outside****

```
