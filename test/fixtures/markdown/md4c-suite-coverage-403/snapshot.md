## tokenizes: tokens

```
enter:block-quote[0,52] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,47] enter:data[2,47] exit:data[2,47] exit:chunk-text[2,47] enter:block-quote-prefix[48,49] exit:block-quote-prefix[48,49] enter:block-quote-prefix[50,51] exit:block-quote-prefix[50,51] exit:block-quote[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,77] enter:chunk-text[54,76] enter:data[54,76] exit:data[54,76] exit:chunk-text[54,76] exit:paragraph[54,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: Blockquote[0,52]
    children: Paragraph[2,48]
      children: Text[2,47] value="quote with trailing blank lines inside of it."
  children[1]: Paragraph[54,77]
    children: Text[54,76] value="after the block quote."
```

## prints {"mode":"beautify"}: code

```
> quote with trailing blank lines inside of it.

after the block quote.
```

## prints {"mode":"copy"}: code

```
> quote with trailing blank lines inside of it.
>
>


after the block quote.

```
