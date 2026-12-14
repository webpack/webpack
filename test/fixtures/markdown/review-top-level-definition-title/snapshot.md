## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:block-quote[17,27] enter:block-quote-prefix[17,19] exit:block-quote-prefix[17,19] enter:chunk-text[19,26] enter:data[19,26] exit:data[19,26] exit:chunk-text[19,26] exit:block-quote[17,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,32] enter:chunk-text[28,31] enter:data[28,31] exit:data[28,31] exit:chunk-text[28,31] exit:paragraph[28,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="[y]: /url \"first"
  children[1]: Blockquote[17,27]
    children: Paragraph[19,27]
      children: Text[19,26] value="second\""
  children[2]: Paragraph[28,32]
    children: Text[28,31] value="[y]"
```

## prints {"mode":"beautify"}: code

```
[y]: /url "first

> second"

[y]
```

## prints {"mode":"copy"}: code

```
[y]: /url "first
> second"

[y]

```
