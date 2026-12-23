## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] enter:paragraph[6,16] enter:chunk-text[6,15] enter:data[6,15] exit:data[6,15] exit:chunk-text[6,15] exit:paragraph[6,16] enter:list-unordered[16,28] enter:list-item[16,28] enter:list-item-prefix[16,17] enter:list-item-marker[16,17] exit:list-item-marker[16,17] exit:list-item-prefix[16,17] enter:chunk-text[18,27] enter:data[18,27] exit:data[18,27] exit:chunk-text[18,27] exit:list-item[16,28] exit:list-unordered[16,28] enter:paragraph[28,38] enter:chunk-text[28,37] enter:data[28,37] exit:data[28,37] exit:chunk-text[28,37] exit:paragraph[28,38] enter:list-unordered[38,58] enter:list-item[38,58] enter:list-item-prefix[38,39] enter:list-item-marker[38,39] exit:list-item-marker[38,39] exit:list-item-prefix[38,39] enter:chunk-text[40,57] enter:data[40,57] exit:data[40,57] exit:chunk-text[40,57] exit:list-item[38,58] exit:list-unordered[38,58] enter:paragraph[58,68] enter:chunk-text[58,67] enter:data[58,67] exit:data[58,67] exit:chunk-text[58,67] exit:paragraph[58,68] enter:list-unordered[68,94] enter:list-item[68,94] enter:list-item-prefix[68,69] enter:list-item-marker[68,69] exit:list-item-marker[68,69] exit:list-item-prefix[68,69] enter:chunk-text[70,73] enter:data[70,73] exit:data[70,73] exit:chunk-text[70,73] enter:chunk-text[76,87] enter:data[76,87] exit:data[76,87] exit:chunk-text[76,87] enter:chunk-text[90,93] enter:data[90,93] exit:data[90,93] exit:chunk-text[90,93] exit:list-item[68,94] exit:list-unordered[68,94] enter:paragraph[94,104] enter:chunk-text[94,103] enter:data[94,103] exit:data[94,103] exit:chunk-text[94,103] exit:paragraph[94,104] end=104
```

## parses: tree

```
Root[0,104]
  children[0]: List[0,6]
    children: ListItem[0,6]
      children: ThematicBreak[2,6]
  children[1]: Paragraph[6,16]
    children: Text[6,15] value="paragraph"
  children[2]: List[16,28]
    children: ListItem[16,28]
      children: Heading[18,28] value=1
        children: Text[20,27] value="heading"
  children[3]: Paragraph[28,38]
    children: Text[28,37] value="paragraph"
  children[4]: List[38,58]
    children: ListItem[38,58]
      children: Code[40,58] value="indented code\n" indented
  children[5]: Paragraph[58,68]
    children: Text[58,67] value="paragraph"
  children[6]: List[68,94]
    children: ListItem[68,94]
      children: Code[70,94] value="fenced code\n"
  children[7]: Paragraph[94,104]
    children: Text[94,103] value="paragraph"
```

## prints {"mode":"beautify"}: code

````
- ***

paragraph

- # heading

paragraph

-     indented code

paragraph

- ```
  fenced code
  ```

paragraph
````

## prints {"mode":"copy"}: code

````
- ***
paragraph
- # heading
paragraph
-     indented code
paragraph
- ```
  fenced code
  ```
paragraph

````
