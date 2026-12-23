## tokenizes: tokens

```
enter:block-quote[0,45] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,17] enter:data[6,17] exit:data[6,17] exit:chunk-text[6,17] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:chunk-text[25,44] enter:data[25,44] exit:data[25,44] exit:chunk-text[25,44] exit:block-quote[0,45] end=45
```

## parses: tree

```
Root[0,45]
  children[0]: Blockquote[0,18]
    children: Paragraph[2,18]
      children[0]: Text[2,5] value="foo"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[10,17] value="- - - -"
  children[1]: Blockquote[19,45]
    children: Paragraph[21,45]
      children[0]: Text[21,24] value="foo"
      children[1]: Text[24,25] value="\n"
      children[2]: Text[29,44] value="# not a heading"
```

## prints {"mode":"beautify"}: code

```
> foo
> \- \- \- \-

> foo
> \# not a heading
```

## prints {"mode":"copy"}: code

```
> foo
    - - - -

> foo
    # not a heading

```
