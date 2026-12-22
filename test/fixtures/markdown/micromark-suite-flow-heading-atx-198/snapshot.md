## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:atx-heading[4,5] enter:atx-heading-sequence[4,5] exit:atx-heading-sequence[4,5] exit:atx-heading[4,5] end=5
```

## parses: tree

```
Root[0,5]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Heading[4,5] value=1
```

## prints {"mode":"beautify"}: code

```
> a

# 
```

## prints {"mode":"copy"}: code

```
> a
#
```
