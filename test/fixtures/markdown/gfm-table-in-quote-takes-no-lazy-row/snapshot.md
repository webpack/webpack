## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:block-quote[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Blockquote[0,16]
    children: Paragraph[2,16]
      children[0]: Text[2,5] value="|a|"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[8,11] value="|-|"
      children[3]: Text[11,12] value="\n"
      children[4]: Text[12,15] value="|c|"
```

## prints {"mode":"beautify"}: code

```
> |a|
> |-|
> |c|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a |
> | --- |

|c|
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
> | a |
> | --- |

|c|
```

## prints {"mode":"copy"}: code

```
> |a|
> |-|
|c|

```
