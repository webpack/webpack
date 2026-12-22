## tokenizes: tokens

```
enter:list-unordered[0,56] enter:list-item[0,56] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,56] enter:list-item[10,56] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,23] enter:data[12,23] exit:data[12,23] exit:chunk-text[12,23] enter:chunk-text[28,31] enter:data[28,31] exit:data[28,31] exit:chunk-text[28,31] enter:chunk-text[36,47] enter:data[36,47] exit:data[36,47] exit:chunk-text[36,47] enter:chunk-text[52,55] enter:data[52,55] exit:data[52,55] exit:chunk-text[52,55] exit:list-item[10,56] exit:list-unordered[10,56] exit:list-item[0,56] exit:list-unordered[0,56] enter:paragraph[56,69] enter:chunk-text[56,68] enter:data[56,68] exit:data[56,68] exit:chunk-text[56,68] exit:paragraph[56,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:list-unordered[70,93] enter:list-item[70,93] enter:list-item-prefix[70,71] enter:list-item-marker[70,71] exit:list-item-marker[70,71] exit:list-item-prefix[70,71] enter:chunk-text[72,77] enter:data[72,77] exit:data[72,77] exit:chunk-text[72,77] enter:chunk-text[80,92] enter:data[80,92] exit:data[80,92] exit:chunk-text[80,92] exit:list-item[70,93] exit:list-unordered[70,93] enter:paragraph[93,110] enter:chunk-text[93,109] enter:data[93,109] exit:data[93,109] exit:chunk-text[93,109] exit:paragraph[93,110] enter:line-ending-blank[110,111] exit:line-ending-blank[110,111] enter:list-unordered[111,125] enter:list-item[111,125] enter:list-item-prefix[111,112] enter:list-item-marker[111,112] exit:list-item-marker[111,112] exit:list-item-prefix[111,112] enter:chunk-text[113,124] enter:data[113,124] exit:data[113,124] exit:chunk-text[113,124] exit:list-item[111,125] exit:list-unordered[111,125] enter:paragraph[125,142] enter:chunk-text[125,141] enter:data[125,141] exit:data[125,141] exit:chunk-text[125,141] exit:paragraph[125,142] enter:line-ending-blank[142,143] exit:line-ending-blank[142,143] enter:list-unordered[143,151] enter:list-item[143,151] enter:list-item-prefix[143,144] enter:list-item-marker[143,144] exit:list-item-marker[143,144] exit:list-item-prefix[143,144] enter:chunk-text[145,150] enter:data[145,150] exit:data[145,150] exit:chunk-text[145,150] exit:list-item[143,151] exit:list-unordered[143,151] enter:paragraph[151,168] enter:chunk-text[151,167] enter:data[151,167] exit:data[151,167] exit:chunk-text[151,167] exit:paragraph[151,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:list-unordered[169,187] enter:list-item[169,187] enter:list-item-prefix[169,170] enter:list-item-marker[169,170] exit:list-item-marker[169,170] exit:list-item-prefix[169,170] enter:chunk-text[171,175] enter:data[171,175] exit:data[171,175] exit:chunk-text[171,175] enter:list-unordered[178,187] enter:list-item[178,187] enter:list-item-prefix[178,179] enter:list-item-marker[178,179] exit:list-item-marker[178,179] exit:list-item-prefix[178,179] enter:chunk-text[180,186] enter:data[180,186] exit:data[180,186] exit:chunk-text[180,186] exit:list-item[178,187] exit:list-unordered[178,187] exit:list-item[169,187] exit:list-unordered[169,187] enter:paragraph[187,216] enter:chunk-text[187,215] enter:data[187,215] exit:data[187,215] exit:chunk-text[187,215] exit:paragraph[187,216] end=216
```

## parses: tree

```
Root[0,216]
  children[0]: List[0,56]
    children: ListItem[0,56]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="Setup"
      children[1]: List[10,56]
        children: ListItem[10,56]
          children[0]: Paragraph[12,24]
            children: Text[12,23] value="Install it:"
          children[1]: Code[28,56] value="npm install\n"
  children[1]: Paragraph[56,69]
    children: Text[56,68] value="Then run it."
  children[2]: List[70,93]
    children: ListItem[70,93]
      children[0]: Paragraph[72,78]
        children: Text[72,77] value="Notes"
      children[1]: Blockquote[80,93]
        children: Heading[82,93] value=2
          children: Text[85,92] value="Warning"
  children[3]: Paragraph[93,110]
    children: Text[93,109] value="Not in the list."
  children[4]: List[111,125]
    children: ListItem[111,125]
      children: List[113,125]
        children: ListItem[113,125]
          children: Heading[115,125] value=1
            children: Text[117,124] value="heading"
  children[5]: Paragraph[125,142]
    children: Text[125,141] value="Not in the list."
  children[6]: List[143,151]
    children: ListItem[143,151]
      children: Blockquote[145,151]
        children: ThematicBreak[147,151]
  children[7]: Paragraph[151,168]
    children: Text[151,167] value="Not in the list."
  children[8]: List[169,216]
    children: ListItem[169,216]
      children[0]: Paragraph[171,176]
        children: Text[171,175] value="item"
      children[1]: List[178,216]
        children: ListItem[178,216]
          children: Paragraph[180,216]
            children[0]: Text[180,186] value="nested"
            children[1]: Text[186,187] value="\n"
            children[2]: Text[187,215] value="lazy line in the nested item"
```

## prints {"mode":"beautify"}: code

````
- Setup
  - Install it:
    ```
    npm install
    ```

Then run it.

- Notes
  > ## Warning

Not in the list.

- - # heading

Not in the list.

- > ***

Not in the list.

- item
  - nested
    lazy line in the nested item
````

## prints {"mode":"copy"}: code

````
- Setup
  - Install it:
    ```
    npm install
    ```
Then run it.

- Notes
  > ## Warning
Not in the list.

- - # heading
Not in the list.

- > ***
Not in the list.

- item
  - nested
lazy line in the nested item

````
