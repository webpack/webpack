## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:html-flow[4,12] exit:html-flow[4,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Html[4,12] value="<script>"
```

## prints {"mode":"beautify"}: code

```
> a

<script>
```

## prints {"mode":"copy"}: code

```
> a
<script>
```
