## tokenizes: tokens

```
enter:list-unordered[0,101] enter:list-item[0,101] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,101] enter:list-item[11,101] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,21] enter:data[14,21] exit:data[14,21] exit:chunk-text[14,21] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:chunk-text[24,48] enter:data[24,48] exit:data[24,48] exit:chunk-text[24,48] enter:chunk-text[50,74] enter:data[50,74] exit:data[50,74] exit:chunk-text[50,74] enter:chunk-text[76,100] enter:data[76,100] exit:data[76,100] exit:chunk-text[76,100] exit:list-item[11,101] exit:list-unordered[11,101] exit:list-item[0,101] exit:list-unordered[0,101] end=101
```

## parses: tree

```
Root[0,101]
  children: List[0,101]
    children: ListItem[0,101] spread
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="Level 1"
      children[1]: List[11,101]
        children: ListItem[11,101] spread
          children[0]: Paragraph[14,22]
            children: Text[14,21] value="Level 2"
          children[1]: Paragraph[24,101]
            children[0]: Text[25,48] value="| Column 1 | Column 2 |"
            children[1]: Text[48,49] value="\n"
            children[2]: Text[51,74] value="| -------- | -------- |"
            children[3]: Text[74,75] value="\n"
            children[4]: Text[77,100] value="| abcdefgh | ijklmnop |"
```

## prints {"mode":"beautify"}: code

```
- Level 1
  
  - Level 2
    
    | Column 1 | Column 2 |
    | -------- | -------- |
    | abcdefgh | ijklmnop |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
- Level 1
  
  - Level 2
    
    | Column 1 | Column 2 |
    | --- | --- |
    | abcdefgh | ijklmnop |
```

## prints {"mode":"copy"}: code

```
- Level 1

	- Level 2

		| Column 1 | Column 2 |
		| -------- | -------- |
		| abcdefgh | ijklmnop |

```
