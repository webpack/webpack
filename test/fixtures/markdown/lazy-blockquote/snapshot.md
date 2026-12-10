## tokenizes: tokens

```
enter:block-quote[0,6] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:block-quote[0,6] enter:paragraph[6,10] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:paragraph[6,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Blockquote[0,10]
    children: Paragraph[2,10]
      children: Text[2,9] value="foo\nbar"
```

## prints {"mode":"minify"}: code

```
> foo
> bar
```

## prints {"mode":"beautify"}: code

```
> foo
> bar
```
