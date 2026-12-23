## tokenizes: tokens

```
enter:list-ordered[0,33] enter:list-item[0,33] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,10] enter:data[3,10] exit:data[3,10] exit:chunk-text[3,10] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:chunk-text[25,32] enter:data[25,32] exit:data[25,32] exit:chunk-text[25,32] exit:list-item[0,33] exit:list-ordered[0,33] enter:block-quote[33,54] enter:block-quote-prefix[35,36] exit:block-quote-prefix[35,36] enter:chunk-text[36,42] enter:data[36,42] exit:data[36,42] exit:chunk-text[36,42] enter:block-quote-prefix[46,47] exit:block-quote-prefix[46,47] enter:chunk-text[47,53] enter:data[47,53] exit:data[47,53] exit:chunk-text[47,53] exit:block-quote[33,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: List[0,33] value=1 ordered
    children: ListItem[0,33]
      children: Blockquote[3,33]
        children: Blockquote[4,33]
          children: Blockquote[5,33]
            children: Paragraph[7,33]
              children[0]: Text[7,10] value="foo"
              children[1]: Text[10,11] value="\n"
              children[2]: Text[14,17] value="bar"
              children[3]: Text[17,18] value="\n"
              children[4]: Text[18,21] value="baz"
              children[5]: Text[21,22] value="\n"
              children[6]: Text[29,32] value="foo"
  children[1]: Blockquote[33,54]
    children: Blockquote[36,54]
      children: Blockquote[37,54]
        children: Paragraph[39,54]
          children[0]: Text[39,42] value="bar"
          children[1]: Text[42,43] value="\n"
          children[2]: Text[50,53] value="baz"
```

## prints {"mode":"beautify"}: code

```
1. > > > foo
   > > > bar
   > > > baz
   > > > foo

> > > bar
> > > baz
```

## prints {"mode":"copy"}: code

```
1. >>> foo
   bar
baz
   >>> foo
  >>> bar
   >>> baz

```
