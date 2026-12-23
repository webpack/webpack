## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:block-quote[4,6] enter:block-quote-prefix[4,5] exit:block-quote-prefix[4,5] exit:block-quote[4,6] end=6
```

## parses: tree

```
Root[0,6]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="foo"
  children[1]: Blockquote[4,6]
```

## prints {"mode":"beautify"}: code

```
foo

>
```

## prints {"mode":"copy"}: code

```
foo
>

```
