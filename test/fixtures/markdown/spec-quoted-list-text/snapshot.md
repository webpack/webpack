## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,15] enter:data[6,15] exit:data[6,15] exit:chunk-text[6,15] exit:block-quote[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Blockquote[0,16]
    children: Paragraph[2,16]
      children[0]: Text[2,5] value="foo"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[10,15] value="- bar"
```

## prints {"mode":"beautify"}: code

```
> foo
> \- bar
```

## prints {"mode":"copy"}: code

```
> foo
    - bar

```
