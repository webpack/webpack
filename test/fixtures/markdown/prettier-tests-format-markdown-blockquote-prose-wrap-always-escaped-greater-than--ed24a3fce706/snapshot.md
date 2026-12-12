## tokenizes: tokens

```
enter:block-quote[0,41] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,4] enter:character-escape[2,4] exit:character-escape[2,4] exit:chunk-text[2,4] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,9] enter:character-escape[7,9] exit:character-escape[7,9] exit:chunk-text[7,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,24] enter:emphasis[13,19] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,18] enter:data[14,18] exit:data[14,18] exit:chunk-text[14,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[13,19] enter:data[19,22] exit:data[19,22] enter:character-escape[22,24] exit:character-escape[22,24] exit:chunk-text[13,24] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:block-quote-prefix[26,28] exit:block-quote-prefix[26,28] enter:chunk-text[28,31] enter:data[28,31] exit:data[28,31] exit:chunk-text[28,31] enter:block-quote-prefix[32,34] exit:block-quote-prefix[32,34] enter:chunk-text[34,40] enter:character-escape[34,36] exit:character-escape[34,36] enter:data[36,40] exit:data[36,40] exit:chunk-text[34,40] exit:block-quote[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Blockquote[0,10]
    children: Paragraph[2,10]
      children[0]: Text[2,4] value=">"
      children[1]: Text[4,5] value="\n"
      children[2]: Text[7,9] value=">"
  children[1]: Blockquote[11,25]
    children: Paragraph[13,25]
      children[0]: Emphasis[13,19]
        children: Text[14,18] value="text"
      children[1]: Text[19,22] value=" > "
      children[2]: Text[22,24] value=">"
  children[2]: Blockquote[26,41]
    children: Paragraph[28,41]
      children[0]: Text[28,31] value="abc"
      children[1]: Text[31,32] value="\n"
      children[2]: Text[34,36] value=">"
      children[3]: Text[36,40] value=" abc"
```

## prints {"mode":"beautify"}: code

```
> \>
> \>

> *text* > \>

> abc
> \> abc
```

## prints {"mode":"copy"}: code

```
> \>
> \>

> *text* > \>

> abc
> \> abc

```
