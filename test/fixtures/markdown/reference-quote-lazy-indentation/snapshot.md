## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:code-indented[4,12] exit:code-indented[4,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Blockquote[0,12]
    children: Paragraph[2,12]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[8,11] value="> b"
```

## prints {"mode":"beautify"}: code

```
> a
> \> b
```

## prints {"mode":"copy"}: code

```
> a
    > b

```
