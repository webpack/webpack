## tokenizes: tokens

```
enter:block-quote[0,27] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,17] enter:data[14,17] exit:data[14,17] exit:chunk-text[14,17] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] enter:chunk-text[22,26] enter:data[22,26] exit:data[22,26] exit:chunk-text[22,26] exit:block-quote[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: Blockquote[0,27]
    children[0]: Paragraph[2,12]
      children[0]: Text[2,5] value="|a|"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[8,11] value="|-|"
    children[1]: Heading[14,18] value=1
      children: Text[16,17] value="h"
    children[2]: Paragraph[20,27]
      children[0]: Text[20,21] value="p"
      children[1]: Text[21,22] value="\n"
      children[2]: Text[22,26] value="lazy"
```

## prints {"mode":"beautify"}: code

```
> |a|
> |-|
>
> # h
>
> p
> lazy
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a |
> | --- |
>
> # h
>
> p
> lazy
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
> | a |
> | --- |
>
> # h
>
> p
> lazy
```

## prints {"mode":"copy"}: code

```
> |a|
> |-|
> # h
> p
lazy

```
