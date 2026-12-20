## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:block-quote[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Blockquote[0,10]
    children: Paragraph[2,10]
      children[0]: Text[2,5] value="foo"
      children[1]: Text[5,6] value="\n"
      children[2]: Text[6,9] value="bar"
```

## prints {"mode":"beautify"}: code

```
> foo
> bar
```

## prints {"mode":"copy"}: code

```
> foo
bar

```
