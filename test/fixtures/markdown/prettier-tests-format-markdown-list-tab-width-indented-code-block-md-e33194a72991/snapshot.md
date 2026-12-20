## tokenizes: tokens

```
enter:list-unordered[0,191] enter:list-item[0,37] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:chunk-text[19,36] enter:data[19,36] exit:data[19,36] exit:chunk-text[19,36] exit:list-item[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:list-item[38,76] enter:list-item-prefix[38,39] enter:list-item-marker[38,39] exit:list-item-marker[38,39] exit:list-item-prefix[38,39] enter:chunk-text[40,54] enter:data[40,54] exit:data[40,54] exit:chunk-text[40,54] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:chunk-text[58,75] enter:data[58,75] exit:data[58,75] exit:chunk-text[58,75] exit:list-item[38,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:list-item[77,130] enter:list-item-prefix[77,78] enter:list-item-marker[77,78] exit:list-item-marker[77,78] exit:list-item-prefix[77,78] enter:chunk-text[79,89] enter:data[79,89] exit:data[79,89] exit:chunk-text[79,89] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:list-unordered[93,130] enter:list-item[93,130] enter:list-item-prefix[93,94] enter:list-item-marker[93,94] exit:list-item-marker[93,94] exit:list-item-prefix[93,94] enter:chunk-text[95,106] enter:data[95,106] exit:data[95,106] exit:chunk-text[95,106] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:chunk-text[112,129] enter:data[112,129] exit:data[112,129] exit:chunk-text[112,129] exit:list-item[93,130] exit:list-unordered[93,130] exit:list-item[77,130] enter:line-ending-blank[130,131] exit:line-ending-blank[130,131] enter:list-item[131,191] enter:list-item-prefix[131,132] enter:list-item-marker[131,132] exit:list-item-marker[131,132] exit:list-item-prefix[131,132] enter:chunk-text[133,165] enter:data[133,165] exit:data[133,165] exit:chunk-text[133,165] enter:line-ending-blank[166,167] exit:line-ending-blank[166,167] enter:chunk-text[169,190] enter:data[169,190] exit:data[169,190] exit:chunk-text[169,190] exit:list-item[131,191] exit:list-unordered[0,191] end=191
```

## parses: tree

```
Root[0,191]
  children: List[0,191] spread
    children[0]: ListItem[0,37] spread
      children[0]: Paragraph[2,16]
        children: Text[2,15] value="[x] task item"
      children[1]: Code[19,37] value="indented code\n" indented
    children[1]: ListItem[38,76] spread
      children[0]: Paragraph[40,55]
        children: Text[40,54] value="unordered item"
      children[1]: Code[58,76] value="indented code\n" indented
    children[2]: ListItem[77,130] spread
      children[0]: Paragraph[79,90]
        children: Text[79,89] value="outer item"
      children[1]: List[93,130]
        children: ListItem[93,130] spread
          children[0]: Paragraph[95,107]
            children: Text[95,106] value="nested item"
          children[1]: Code[112,130] value="indented code\n" indented
    children[3]: ListItem[131,191] spread
      children[0]: Paragraph[133,166]
        children: Text[133,165] value="item with extra code indentation"
      children[1]: Code[169,191] value="    indented code\n" indented
```

## prints {"mode":"beautify"}: code

```
- [x] task item
  
      indented code

- unordered item
  
      indented code

- outer item
  
  - nested item
    
        indented code

- item with extra code indentation
  
          indented code
```

## prints {"mode":"copy"}: code

```
- [x] task item

      indented code

- unordered item

      indented code

- outer item

  - nested item

        indented code

- item with extra code indentation

          indented code

```
