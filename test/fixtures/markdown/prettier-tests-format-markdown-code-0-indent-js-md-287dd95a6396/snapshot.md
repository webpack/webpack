## tokenizes: tokens

```
enter:list-unordered[0,214] enter:list-item[0,214] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,214] enter:list-item[6,214] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:list-unordered[14,214] enter:list-item[14,214] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:chunk-text[24,29] enter:data[24,27] exit:data[24,27] enter:data[27,29] exit:data[27,29] exit:chunk-text[24,29] enter:chunk-text[36,39] enter:data[36,38] exit:data[36,38] enter:data[38,39] exit:data[38,39] exit:chunk-text[36,39] enter:chunk-text[46,71] enter:data[46,71] exit:data[46,71] exit:chunk-text[46,71] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:chunk-text[79,104] enter:data[79,104] exit:data[79,104] exit:chunk-text[79,104] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:chunk-text[112,137] enter:data[112,137] exit:data[112,137] exit:chunk-text[112,137] enter:chunk-text[144,145] enter:data[144,145] exit:data[144,145] exit:chunk-text[144,145] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:chunk-text[153,163] enter:data[153,162] exit:data[153,162] enter:data[162,163] exit:data[162,163] exit:chunk-text[153,163] enter:chunk-text[170,173] enter:data[170,173] exit:data[170,173] exit:chunk-text[170,173] enter:line-ending-blank[174,175] exit:line-ending-blank[174,175] enter:chunk-text[181,184] enter:data[181,184] exit:data[181,184] exit:chunk-text[181,184] enter:line-ending-blank[185,186] exit:line-ending-blank[185,186] enter:chunk-text[192,195] enter:data[192,195] exit:data[192,195] exit:chunk-text[192,195] enter:chunk-text[202,203] enter:data[202,203] exit:data[202,203] exit:chunk-text[202,203] enter:chunk-text[210,213] enter:data[210,213] exit:data[210,213] exit:chunk-text[210,213] exit:list-item[14,214] exit:list-unordered[14,214] exit:list-item[6,214] exit:list-unordered[6,214] exit:list-item[0,214] exit:list-unordered[0,214] end=214
```

## parses: tree

```
Root[0,214]
  children: List[0,214]
    children: ListItem[0,214]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="1"
      children[1]: List[6,214]
        children: ListItem[6,214]
          children[0]: Paragraph[8,10]
            children: Text[8,9] value="2"
          children[1]: List[14,214]
            children: ListItem[14,214]
              children[0]: Paragraph[16,18]
                children: Text[16,17] value="3"
              children[1]: Code[24,214] name="js" value="md`\n# this is the root indent\n\n# this is the root indent\n\n# this is the root indent\n`\n\nsomething`\nasd\n\nasd\n\nasd\n`\n" lang[27,29]
```

## prints {"mode":"beautify"}: code

````
- 1
  - 2
    - 3
      ```js
      md`
      # this is the root indent
      
      # this is the root indent
      
      # this is the root indent
      `
      
      something`
      asd
      
      asd
      
      asd
      `
      ```
````

## prints {"mode":"copy"}: code

````
- 1
  - 2
    - 3
      ```js
      md`
      # this is the root indent

      # this is the root indent

      # this is the root indent
      `

      something`
      asd

      asd

      asd
      `
      ```

````
