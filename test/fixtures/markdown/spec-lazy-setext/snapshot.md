## tokenizes: tokens

```
enter:block-quote[0,14] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] exit:block-quote[0,14] end=14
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
