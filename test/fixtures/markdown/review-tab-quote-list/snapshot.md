## tokenizes: tokens

```
enter:block-quote[0,35] enter:block-quote-prefix[2,4] exit:block-quote-prefix[2,4] enter:chunk-text[4,10] enter:data[4,10] exit:data[4,10] exit:chunk-text[4,10] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,21] enter:data[15,21] exit:data[15,21] exit:chunk-text[15,21] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:block-quote-prefix[26,28] exit:block-quote-prefix[26,28] enter:chunk-text[28,34] enter:data[28,34] exit:data[28,34] exit:chunk-text[28,34] exit:block-quote[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Blockquote[0,11]
    children: List[4,11]
      children: ListItem[4,11]
        children: Paragraph[6,11]
          children: Text[6,10] value="item"
  children[1]: Blockquote[12,22]
    children: List[14,22]
      children: ListItem[14,22]
        children: Paragraph[17,22]
          children: Text[17,21] value="item"
  children[2]: Blockquote[23,35]
    children: List[27,35]
      children: ListItem[27,35]
        children: Paragraph[30,35]
          children: Text[30,34] value="item"
```

## prints {"mode":"beautify"}: code

```
> - item

> - item

> - item
```

## prints {"mode":"copy"}: code

```
  >	- item

 >	- item

   >	- item

```
