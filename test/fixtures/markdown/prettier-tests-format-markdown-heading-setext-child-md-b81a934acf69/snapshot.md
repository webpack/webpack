## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,7] enter:data[1,7] exit:data[1,7] exit:chunk-text[1,7] enter:block-quote-prefix[8,9] exit:block-quote-prefix[8,9] enter:chunk-text[9,15] enter:data[9,15] exit:data[9,15] exit:chunk-text[9,15] exit:block-quote[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:list-unordered[17,119] enter:list-item[17,119] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] enter:list-unordered[29,119] enter:list-item[29,69] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,40] enter:data[33,40] exit:data[33,40] exit:chunk-text[33,40] enter:chunk-text[47,54] enter:data[47,54] exit:data[47,54] exit:chunk-text[47,54] enter:chunk-text[61,68] enter:data[61,68] exit:data[61,68] exit:chunk-text[61,68] exit:list-item[29,69] enter:list-item[71,119] enter:list-item-prefix[73,74] enter:list-item-marker[73,74] exit:list-item-marker[73,74] exit:list-item-prefix[73,74] enter:chunk-text[75,82] enter:data[75,82] exit:data[75,82] exit:chunk-text[75,82] enter:chunk-text[89,100] enter:data[89,100] exit:data[89,100] exit:chunk-text[89,100] enter:chunk-text[107,118] enter:data[107,118] exit:data[107,118] exit:chunk-text[107,118] exit:list-item[71,119] exit:list-unordered[29,119] exit:list-item[17,119] exit:list-unordered[17,119] end=119
```

## parses: tree

```
Root[0,119]
  children[0]: Blockquote[0,16]
    children: Blockquote[1,16]
      children: Blockquote[2,16]
        children: Heading[4,16] value=1 setext
          children: Text[4,7] value="bar"
  children[1]: List[17,119]
    children: ListItem[17,119]
      children[0]: Paragraph[19,27]
        children: Text[19,26] value="in list"
      children[1]: List[29,119]
        children[0]: ListItem[29,69]
          children: Heading[33,69] value=1 setext
            children[0]: Text[33,40] value="in list"
            children[1]: Text[40,41] value="\n"
            children[2]: Text[47,54] value="heading"
        children[1]: ListItem[71,119]
          children[0]: Paragraph[75,83]
            children: Text[75,82] value="in list"
          children[1]: Blockquote[89,119]
            children: Blockquote[90,119]
              children: Blockquote[91,119]
                children: Heading[93,119] value=1 setext
                  children: Text[93,100] value="heading"
```

## prints {"mode":"beautify"}: code

```
> > > bar
> > > ===

- in list
  - in list
    heading
    ===
  - in list
    > > > heading
    > > > ===
```

## prints {"mode":"copy"}: code

```
>>> bar
>>> ===

- in list
    - in list
      heading
      =======
    - in list
      >>> heading
      >>> =======

```
