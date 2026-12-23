## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,24] exit:data[0,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:list-unordered[26,48] enter:list-item[26,48] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,32] enter:data[28,32] exit:data[28,32] exit:chunk-text[28,32] enter:chunk-text[33,47] enter:data[33,47] exit:data[33,47] exit:chunk-text[33,47] exit:list-item[26,48] exit:list-unordered[26,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:block-quote[49,91] enter:block-quote-prefix[49,51] exit:block-quote-prefix[49,51] enter:chunk-text[51,60] enter:data[51,60] exit:data[51,60] exit:chunk-text[51,60] enter:chunk-text[61,75] enter:data[61,75] exit:data[61,75] exit:chunk-text[61,75] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:block-quote-prefix[77,79] exit:block-quote-prefix[77,79] enter:chunk-text[79,90] enter:data[79,90] exit:data[79,90] exit:chunk-text[79,90] exit:block-quote[49,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:list-unordered[92,106] enter:list-item[92,106] enter:list-item-prefix[92,93] enter:list-item-marker[92,93] exit:list-item-marker[92,93] exit:list-item-prefix[92,93] enter:chunk-text[94,105] enter:data[94,105] exit:data[94,105] exit:chunk-text[94,105] exit:list-item[92,106] exit:list-unordered[92,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:setext-heading[107,136] enter:chunk-text[107,131] enter:data[107,131] exit:data[107,131] exit:chunk-text[107,131] enter:setext-heading-line[132,136] exit:setext-heading-line[132,136] exit:setext-heading[107,136] enter:line-ending-blank[136,137] exit:line-ending-blank[136,137] enter:paragraph[137,162] enter:chunk-text[137,161] enter:data[137,161] exit:data[137,161] exit:chunk-text[137,161] exit:paragraph[137,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:block-quote[163,173] enter:block-quote-prefix[163,165] exit:block-quote-prefix[163,165] enter:chunk-text[165,172] enter:data[165,172] exit:data[165,172] exit:chunk-text[165,172] exit:block-quote[163,173] enter:paragraph[173,178] enter:chunk-text[173,177] enter:data[173,177] exit:data[173,177] exit:chunk-text[173,177] exit:paragraph[173,178] end=178
```

## parses: tree

```
Root[0,178]
  children[0]: Paragraph[0,25]
    children[0]: Text[0,9] value="paragraph"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,24] value="# continuation"
  children[1]: List[26,48]
    children: ListItem[26,48]
      children: Paragraph[28,48]
        children[0]: Text[28,32] value="item"
        children[1]: Text[32,33] value="\n"
        children[2]: Text[33,47] value="# continuation"
  children[2]: Blockquote[49,76]
    children: Paragraph[51,76]
      children[0]: Text[51,60] value="paragraph"
      children[1]: Text[60,61] value="\n"
      children[2]: Text[61,75] value="# continuation"
  children[3]: Blockquote[77,91]
    children: Paragraph[79,91]
      children: Text[79,90] value="# paragraph"
  children[4]: List[92,106]
    children: ListItem[92,106]
      children: Paragraph[94,106]
        children: Text[94,105] value="# paragraph"
  children[5]: Heading[107,136] value=1 setext
    children[0]: Text[107,117] value="first line"
    children[1]: Text[117,118] value="\n"
    children[2]: Text[118,131] value="# second line"
  children[6]: Paragraph[137,162]
    children[0]: Text[137,142] value="a | b"
    children[1]: Text[142,143] value="\n"
    children[2]: Text[143,148] value="--|--"
    children[3]: Text[148,149] value="\n"
    children[4]: Text[149,161] value="# row | cell"
  children[7]: Blockquote[163,173]
    children: Blockquote[165,173]
      children: List[167,173]
        children: ListItem[167,173]
          children: Heading[169,173] value=1
  children[8]: Paragraph[173,178]
    children: Text[173,177] value="##  "
```

## prints {"mode":"beautify"}: code

```
paragraph
# continuation

- item
  # continuation

> paragraph
> # continuation

> # paragraph

- # paragraph

first line
# second line
===

a | b
--|--
# row | cell

> > - # 

##  
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
paragraph
# continuation

- item
  # continuation

> paragraph
> # continuation

> # paragraph

- # paragraph

first line
# second line
===

| a | b |
| --- | --- |
| # row | cell |

> > - # 

##  
```

## prints {"mode":"copy"}: code

```
paragraph
# continuation

- item
# continuation

> paragraph
# continuation

> # paragraph

- # paragraph

first line
# second line
===

a | b
--|--
# row | cell

> > - #  
##  

```
