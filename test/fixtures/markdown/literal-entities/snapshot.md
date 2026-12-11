## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,39] exit:data[0,39] exit:chunk-text[0,39] exit:paragraph[0,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:block-quote[41,62] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,54] enter:data[43,54] exit:data[43,54] exit:chunk-text[43,54] enter:block-quote-prefix[55,57] exit:block-quote-prefix[55,57] enter:chunk-text[57,61] enter:data[57,61] exit:data[57,61] exit:chunk-text[57,61] exit:block-quote[41,62] end=62
```

## parses: tree

```
Root[0,62]
  children[0]: Paragraph[0,40]
    children[0]: Text[0,5] value="*"
    children[1]: Text[5,6] value="x"
    children[2]: Text[6,11] value="*"
    children[3]: Text[11,12] value=" "
    children[4]: Text[12,16] value="<"
    children[5]: Text[16,35] value="https://example.com"
    children[6]: Text[35,39] value=">"
  children[1]: Blockquote[41,62]
    children: Paragraph[43,62]
      children[0]: Text[43,48] value="*"
      children[1]: Text[48,49] value="x"
      children[2]: Text[49,54] value="*"
      children[3]: Text[54,55] value="\n"
      children[4]: Text[57,61] value="next"
```

## prints {"mode":"beautify"}: code

```
&#42;x&#42; &lt;https://example.com&gt;

> &#42;x&#42;
> next
```

## prints {"mode":"copy"}: code

```
&#42;x&#42; &lt;https://example.com&gt;

> &#42;x&#42;
> next

```
