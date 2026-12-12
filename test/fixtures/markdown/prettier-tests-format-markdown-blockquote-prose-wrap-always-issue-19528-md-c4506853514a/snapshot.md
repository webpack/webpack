## tokenizes: tokens

```
enter:block-quote[0,29] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,8] enter:data[2,6] exit:data[2,6] enter:character-escape[6,8] exit:character-escape[6,8] exit:chunk-text[2,8] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,22] enter:strong[12,20] enter:attention-sequence[12,14] exit:attention-sequence[12,14] enter:chunk-text[14,18] enter:data[14,18] exit:data[14,18] exit:chunk-text[14,18] enter:attention-sequence[18,20] exit:attention-sequence[18,20] exit:strong[12,20] enter:character-escape[20,22] exit:character-escape[20,22] exit:chunk-text[12,22] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,28] enter:character-escape[26,28] exit:character-escape[26,28] exit:chunk-text[26,28] exit:block-quote[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Blockquote[0,9]
    children: Paragraph[2,9]
      children[0]: Text[2,6] value="test"
      children[1]: Text[6,8] value=">"
  children[1]: Blockquote[10,23]
    children: Paragraph[12,23]
      children[0]: Strong[12,20]
        children: Text[14,18] value="test"
      children[1]: Text[20,22] value=">"
  children[2]: Blockquote[24,29]
    children: Paragraph[26,29]
      children: Text[26,28] value=">"
```

## prints {"mode":"beautify"}: code

```
> test\>

> **test**\>

> \>
```

## prints {"mode":"copy"}: code

```
> test\>

> **test**\>

> \>

```
