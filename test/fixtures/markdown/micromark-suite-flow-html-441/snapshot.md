## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:html-flow[4,7] exit:html-flow[4,7] end=7
```

## parses: tree

```
Root[0,7]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Html[4,7] value="<!b"
```

## prints {"mode":"beautify"}: code

```
> a

<!b
```

## prints {"mode":"copy"}: code

```
> a
<!b
```
