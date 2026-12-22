## tokenizes: tokens

```
enter:block-quote[0,6] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:block-quote[0,6] enter:paragraph[6,11] enter:chunk-text[6,11] enter:emphasis[6,11] enter:attention-sequence[6,7] exit:attention-sequence[6,7] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[6,11] exit:chunk-text[6,11] exit:paragraph[6,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: Blockquote[0,6]
    children: Html[2,6] value="<a>\n"
  children[1]: Paragraph[6,11]
    children: Emphasis[6,11]
      children: Text[7,10] value="bar"
```

## prints {"mode":"beautify"}: code

```
> <a>

*bar*
```

## prints {"mode":"copy"}: code

```
> <a>
*bar*
```
