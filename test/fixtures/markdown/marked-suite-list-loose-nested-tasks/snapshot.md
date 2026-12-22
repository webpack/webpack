## tokenizes: tokens

```
enter:list-unordered[0,195] enter:list-item[0,106] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,25] enter:data[2,25] exit:data[2,25] exit:chunk-text[2,25] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:list-unordered[29,106] enter:list-item[29,56] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,55] enter:data[31,55] exit:data[31,55] exit:chunk-text[31,55] exit:list-item[29,56] enter:list-item[58,78] enter:list-item-prefix[58,59] enter:list-item-marker[58,59] exit:list-item-marker[58,59] exit:list-item-prefix[58,59] enter:chunk-text[60,77] enter:data[60,77] exit:data[60,77] exit:chunk-text[60,77] exit:list-item[58,78] enter:list-item[80,106] enter:list-item-prefix[80,81] enter:list-item-marker[80,81] exit:list-item-marker[80,81] exit:list-item-prefix[80,81] enter:chunk-text[82,105] enter:data[82,105] exit:data[82,105] exit:chunk-text[82,105] exit:list-item[80,106] exit:list-unordered[29,106] exit:list-item[0,106] enter:list-item[106,195] enter:list-item-prefix[106,107] enter:list-item-marker[106,107] exit:list-item-marker[106,107] exit:list-item-prefix[106,107] enter:chunk-text[108,125] enter:data[108,125] exit:data[108,125] exit:chunk-text[108,125] enter:line-ending-blank[126,127] exit:line-ending-blank[126,127] enter:list-unordered[129,195] enter:list-item[129,146] enter:list-item-prefix[129,130] enter:list-item-marker[129,130] exit:list-item-marker[129,130] exit:list-item-prefix[129,130] enter:chunk-text[131,145] enter:data[131,145] exit:data[131,145] exit:chunk-text[131,145] exit:list-item[129,146] enter:list-item[148,195] enter:list-item-prefix[148,149] enter:list-item-marker[148,149] exit:list-item-marker[148,149] exit:list-item-prefix[148,149] enter:chunk-text[150,165] enter:data[150,165] exit:data[150,165] exit:chunk-text[150,165] enter:line-ending-blank[166,167] exit:line-ending-blank[166,167] enter:list-unordered[171,195] enter:list-item[171,195] enter:list-item-prefix[171,172] enter:list-item-marker[171,172] exit:list-item-marker[171,172] exit:list-item-prefix[171,172] enter:chunk-text[173,194] enter:data[173,194] exit:data[173,194] exit:chunk-text[173,194] exit:list-item[171,195] exit:list-unordered[171,195] exit:list-item[148,195] exit:list-unordered[129,195] exit:list-item[106,195] exit:list-unordered[0,195] end=195
```

## parses: tree

```
Root[0,195]
  children: List[0,195]
    children[0]: ListItem[0,106] spread
      children[0]: Paragraph[2,26]
        children: Text[2,25] value="[ ] Prepare the project"
      children[1]: List[29,106]
        children[0]: ListItem[29,56]
          children: Paragraph[31,56]
            children: Text[31,55] value="[ ] Install dependencies"
        children[1]: ListItem[58,78]
          children: Paragraph[60,78]
            children: Text[60,77] value="[x] Update Marked"
        children[2]: ListItem[80,106]
          children: Paragraph[82,106]
            children: Text[82,105] value="[ ] Check the rendering"
    children[1]: ListItem[106,195] spread
      children[0]: Paragraph[108,126]
        children: Text[108,125] value="[x] Run the tests"
      children[1]: List[129,195]
        children[0]: ListItem[129,146]
          children: Paragraph[131,146]
            children: Text[131,145] value="[x] Test lists"
        children[1]: ListItem[148,195] spread
          children[0]: Paragraph[150,166]
            children: Text[150,165] value="[ ] Test tables"
          children[1]: List[171,195]
            children: ListItem[171,195]
              children: Paragraph[173,195]
                children: Text[173,194] value="[ ] Test nested cases"
```

## prints {"mode":"beautify"}: code

```
* [ ] Prepare the project
  
  * [ ] Install dependencies
  * [x] Update Marked
  * [ ] Check the rendering
* [x] Run the tests
  
  * [x] Test lists
  * [ ] Test tables
    
    * [ ] Test nested cases
```

## prints {"mode":"copy"}: code

```
* [ ] Prepare the project

  * [ ] Install dependencies
  * [x] Update Marked
  * [ ] Check the rendering
* [x] Run the tests

  * [x] Test lists
  * [ ] Test tables

    * [ ] Test nested cases

```
