## tokenizes: tokens

```
enter:block-quote[0,13] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,12] enter:data[1,3] exit:data[1,3] enter:emphasis[3,12] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,11] enter:data[4,11] exit:data[4,11] exit:chunk-text[4,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[3,12] exit:chunk-text[1,12] exit:block-quote[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Blockquote[0,13]
    children: List[1,13]
      children: ListItem[1,13]
        children: Paragraph[3,13]
          children: Emphasis[3,12]
            children: Text[4,11] value="literal"
```

## prints {"mode":"beautify"}: code

```
> - *literal*
```

## prints {"mode":"copy"}: code

```
>- *literal*

```
