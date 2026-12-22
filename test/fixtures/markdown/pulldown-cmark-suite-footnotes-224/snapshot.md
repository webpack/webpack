## tokenizes: tokens

```
enter:block-quote[0,66] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,33] enter:data[2,27] exit:data[2,27] enter:data[27,33] exit:data[27,33] exit:chunk-text[2,33] enter:block-quote-prefix[34,35] exit:block-quote-prefix[34,35] enter:block-quote-prefix[36,38] exit:block-quote-prefix[36,38] enter:chunk-text[38,65] enter:data[38,65] exit:data[38,65] exit:chunk-text[38,65] exit:block-quote[0,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,315] enter:chunk-text[67,314] enter:data[67,314] exit:data[67,314] exit:chunk-text[67,314] exit:paragraph[67,315] end=315
```

## parses: tree

```
Root[0,315]
  children[0]: Blockquote[0,66]
    children[0]: Paragraph[2,34]
      children: Text[2,33] value="He's also really stupid. [^why]"
    children[1]: Paragraph[38,66]
      children: Text[38,65] value="[^why]: Because your mamma!"
  children[1]: Paragraph[67,315]
    children: Text[67,314] value="As such, we can guarantee that the non-childish forms of entertainment are probably more entertaining to adults, since, having had a whole childhood doing the childish ones, the non-childish ones are merely the ones that haven't gotten boring yet."
```

## prints {"mode":"beautify"}: code

```
> He's also really stupid. [^why]
>
> [^why]: Because your mamma!

As such, we can guarantee that the non-childish forms of entertainment are probably more entertaining to adults, since, having had a whole childhood doing the childish ones, the non-childish ones are merely the ones that haven't gotten boring yet.
```

## prints {"mode":"copy"}: code

```
> He's also really stupid. [^why]
>
> [^why]: Because your mamma!

As such, we can guarantee that the non-childish forms of entertainment are probably more entertaining to adults, since, having had a whole childhood doing the childish ones, the non-childish ones are merely the ones that haven't gotten boring yet.

```
