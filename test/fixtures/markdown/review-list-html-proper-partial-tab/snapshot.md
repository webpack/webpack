## tokenizes: tokens

```
enter:list-unordered[0,25] enter:list-item[0,25] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[5,12] enter:data[5,12] exit:data[5,12] exit:chunk-text[5,12] enter:chunk-text[13,15] enter:data[13,15] exit:data[13,15] exit:chunk-text[13,15] enter:chunk-text[16,24] enter:data[16,24] exit:data[16,24] exit:chunk-text[16,24] exit:list-item[0,25] exit:list-unordered[0,25] end=25
```

## parses: tree

```
Root[0,25]
  children: List[0,25]
    children: ListItem[0,25] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[5,25] value="  <span>\n  x\n  </span>\n"
```

## prints {"mode":"beautify"}: code

```
- a
  
    <span>
    x
    </span>

```

## prints {"mode":"copy"}: code

```
- a

	<span>
	x
	</span>

```
