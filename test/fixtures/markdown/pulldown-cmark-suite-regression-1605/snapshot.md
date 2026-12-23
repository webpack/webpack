## tokenizes: tokens

```
enter:paragraph[0,61] enter:chunk-text[0,60] enter:data[0,60] exit:data[0,60] exit:chunk-text[0,60] exit:paragraph[0,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:list-unordered[62,74] enter:list-item[62,74] enter:list-item-prefix[63,64] enter:list-item-marker[63,64] exit:list-item-marker[63,64] exit:list-item-prefix[63,64] enter:chunk-text[65,67] enter:data[65,67] exit:data[65,67] exit:chunk-text[65,67] enter:line-ending-blank[68,69] exit:line-ending-blank[68,69] enter:list-unordered[72,74] enter:list-item[72,74] enter:list-item-prefix[72,73] enter:list-item-marker[72,73] exit:list-item-marker[72,73] exit:list-item-prefix[72,73] exit:list-item[72,74] exit:list-unordered[72,74] exit:list-item[62,74] exit:list-unordered[62,74] enter:line-ending-blank[74,75] exit:line-ending-blank[74,75] enter:paragraph[75,136] enter:chunk-text[75,135] enter:data[75,135] exit:data[75,135] exit:chunk-text[75,135] exit:paragraph[75,136] enter:line-ending-blank[136,137] exit:line-ending-blank[136,137] enter:list-unordered[137,149] enter:list-item[137,149] enter:list-item-prefix[138,139] enter:list-item-marker[138,139] exit:list-item-marker[138,139] exit:list-item-prefix[138,139] enter:chunk-text[140,142] enter:data[140,142] exit:data[140,142] exit:chunk-text[140,142] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:list-unordered[147,149] enter:list-item[147,149] enter:list-item-prefix[147,148] enter:list-item-marker[147,148] exit:list-item-marker[147,148] exit:list-item-prefix[147,148] exit:list-item[147,149] exit:list-unordered[147,149] exit:list-item[137,149] exit:list-unordered[137,149] end=149
```

## parses: tree

```
Root[0,149]
  children[0]: Paragraph[0,61]
    children: Text[0,60] value="The second hyphen should parse the same way in both samples."
  children[1]: List[62,74]
    children: ListItem[62,74] spread
      children[0]: Blockquote[65,68]
        children: List[66,68]
          children: ListItem[66,68]
      children[1]: List[72,74]
        children: ListItem[72,74]
  children[2]: Paragraph[75,136]
    children: Text[75,135] value="The second hyphen should parse the same way in both samples."
  children[3]: List[137,149]
    children: ListItem[137,149] spread
      children[0]: Blockquote[140,143]
        children: Paragraph[141,143]
          children: Text[141,142] value="x"
      children[1]: List[147,149]
        children: ListItem[147,149]
```

## prints {"mode":"beautify"}: code

```
The second hyphen should parse the same way in both samples.

- > * 
  
  - 

The second hyphen should parse the same way in both samples.

- > x
  
  - 
```

## prints {"mode":"copy"}: code

```
The second hyphen should parse the same way in both samples.

 - >*

   -

The second hyphen should parse the same way in both samples.

 - >x

   -

```
