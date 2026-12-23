## tokenizes: tokens

```
enter:block-quote[0,36] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,23] enter:data[14,23] exit:data[14,23] exit:chunk-text[14,23] enter:chunk-text[24,35] enter:data[24,35] exit:data[24,35] exit:chunk-text[24,35] exit:block-quote[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Blockquote[0,36]
    children: Paragraph[2,36]
      children[0]: Text[2,11] value="foo | bar"
      children[1]: Text[11,12] value="\n"
      children[2]: Text[14,23] value="--- | ---"
      children[3]: Text[23,24] value="\n"
      children[4]: Text[24,35] value="yolo | swag"
```

## prints {"mode":"beautify"}: code

```
> foo | bar
> --- | ---
> yolo | swag
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | foo | bar |
> | --- | --- |

yolo | swag
```

## prints {"mode":"copy"}: code

```
> foo | bar
> --- | ---
yolo | swag

```
