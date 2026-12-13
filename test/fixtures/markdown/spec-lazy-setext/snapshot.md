## tokenizes: tokens

```
enter:block-quote[0,6] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:block-quote[0,6] enter:setext-heading[6,14] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:setext-heading-line[10,14] exit:setext-heading-line[10,14] exit:setext-heading[6,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Blockquote[0,14]
    children: Paragraph[2,14]
      children[0]: Text[2,5] value="foo"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[6,9] value="bar"
      children[3]: Text[9,10] value="\n"
      children[4]: Text[10,13] value="==="
```

## prints {"mode":"beautify"}: code

```
> foo
> bar
> \=\=\=
```

## prints {"mode":"copy"}: code

```
> foo
bar
===

```
