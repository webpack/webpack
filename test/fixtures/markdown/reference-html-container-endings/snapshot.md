## tokenizes: tokens

```
enter:block-quote[0,27] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:block-quote-prefix[7,8] exit:block-quote-prefix[7,8] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,18] enter:data[15,18] exit:data[15,18] exit:chunk-text[15,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:block-quote[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:list-unordered[28,64] enter:list-item[28,64] enter:list-item-prefix[28,29] enter:list-item-marker[28,29] exit:list-item-marker[28,29] exit:list-item-prefix[28,29] enter:chunk-text[30,38] enter:data[30,38] exit:data[30,38] exit:chunk-text[30,38] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:chunk-text[42,43] enter:data[42,43] exit:data[42,43] exit:chunk-text[42,43] enter:chunk-text[46,55] enter:data[46,55] exit:data[46,55] exit:chunk-text[46,55] enter:chunk-text[58,63] enter:data[58,63] exit:data[58,63] exit:chunk-text[58,63] exit:list-item[28,64] exit:list-unordered[28,64] end=64
```

## parses: tree

```
Root[0,64]
  children[0]: Blockquote[0,27]
    children[0]: Html[2,19] value="<!--\n\nx\n-->\n"
    children[1]: Paragraph[21,27]
      children: Text[21,26] value="after"
  children[1]: List[28,64]
    children: ListItem[28,64]
      children[0]: Html[30,56] value="<script>\n\nx\n</script>\n"
      children[1]: Paragraph[58,64]
        children: Text[58,63] value="after"
```

## prints {"mode":"beautify"}: code

```
> <!--
>
> x
> -->
>
> after

- <script>
  
  x
  </script>
  after

```

## prints {"mode":"copy"}: code

```
> <!--
>
> x
> -->
> after

- <script>

  x
  </script>
  after

```
