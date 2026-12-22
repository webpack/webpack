## tokenizes: tokens

```
enter:list-unordered[0,10] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:list-item[0,10] exit:list-unordered[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[11,35] enter:list-item[11,35] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] enter:chunk-text[19,28] enter:data[19,28] exit:data[19,28] exit:chunk-text[19,28] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] exit:list-item[11,35] exit:list-unordered[11,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:list-unordered[36,54] enter:list-item[36,54] enter:list-item-prefix[36,37] enter:list-item-marker[36,37] exit:list-item-marker[36,37] exit:list-item-prefix[36,37] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] enter:thematic-break[44,48] exit:thematic-break[44,48] enter:chunk-text[50,53] enter:data[50,53] exit:data[50,53] exit:chunk-text[50,53] exit:list-item[36,54] exit:list-unordered[36,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:list-ordered[55,91] enter:list-item[55,91] enter:list-item-prefix[55,57] enter:list-item-value[55,56] exit:list-item-value[55,56] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[55,57] enter:chunk-text[58,61] enter:data[58,61] exit:data[58,61] exit:chunk-text[58,61] enter:chunk-text[65,68] enter:data[65,68] exit:data[65,68] exit:chunk-text[65,68] enter:chunk-text[72,76] enter:data[72,76] exit:data[72,76] exit:chunk-text[72,76] enter:chunk-text[80,83] enter:data[80,83] exit:data[80,83] exit:chunk-text[80,83] enter:chunk-text[87,90] enter:data[87,90] exit:data[87,90] exit:chunk-text[87,90] exit:list-item[55,91] exit:list-ordered[55,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:block-quote[92,107] enter:block-quote-prefix[92,94] exit:block-quote-prefix[92,94] enter:chunk-text[94,97] enter:data[94,97] exit:data[94,97] exit:chunk-text[94,97] enter:block-quote-prefix[98,100] exit:block-quote-prefix[98,100] enter:chunk-text[100,106] enter:data[100,106] exit:data[100,106] exit:chunk-text[100,106] exit:block-quote[92,107] end=107
```

## parses: tree

```
Root[0,107]
  children[0]: List[0,10]
    children: ListItem[0,10]
      children[0]: List[2,4]
        children: ListItem[2,4]
      children[1]: Paragraph[6,10]
        children: Text[6,9] value="foo"
  children[1]: List[11,35]
    children: ListItem[11,35]
      children[0]: List[13,17]
        children: ListItem[13,17]
          children: Paragraph[15,17]
            children: Text[15,16] value="a"
      children[1]: Heading[19,29] value=1
        children: Text[21,28] value="heading"
      children[2]: Paragraph[31,35]
        children: Text[31,34] value="bar"
  children[2]: List[36,54]
    children: ListItem[36,54]
      children[0]: List[38,42]
        children: ListItem[38,42]
          children: Paragraph[40,42]
            children: Text[40,41] value="a"
      children[1]: ThematicBreak[44,48]
      children[2]: Paragraph[50,54]
        children: Text[50,53] value="baz"
  children[3]: List[55,91] value=1 ordered
    children: ListItem[55,91]
      children[0]: List[58,62]
        children: ListItem[58,62]
          children: Paragraph[60,62]
            children: Text[60,61] value="a"
      children[1]: Code[65,84] value="code\n"
      children[2]: Paragraph[87,91]
        children: Text[87,90] value="qux"
  children[4]: Blockquote[92,107]
    children: List[94,107]
      children: ListItem[94,107]
        children[0]: List[96,98]
          children: ListItem[96,98]
        children[1]: Paragraph[102,107]
          children: Text[102,106] value="quux"
```

## prints {"mode":"beautify"}: code

````
- - 
  foo

* - a
  # heading
  bar

+ - a
  ***
  baz

1. - a
   ```
   code
   ```
   qux

> - - 
>   quux
````

## prints {"mode":"copy"}: code

````
- -
  foo

* - a
  # heading
  bar

+ - a
  ***
  baz

1. - a
   ```
   code
   ```
   qux

> - -
>   quux

````
