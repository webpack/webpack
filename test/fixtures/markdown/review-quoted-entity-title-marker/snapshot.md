## tokenizes: tokens

```
enter:block-quote[0,46] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,37] enter:data[21,37] exit:data[21,37] exit:chunk-text[21,37] enter:block-quote-prefix[38,39] exit:block-quote-prefix[38,39] enter:block-quote-prefix[40,42] exit:block-quote-prefix[40,42] enter:chunk-text[42,45] enter:data[42,45] exit:data[42,45] exit:chunk-text[42,45] exit:block-quote[0,46] end=46
```

## parses: tree

```
Root[0,46]
  children: Blockquote[0,46]
    children[0]: Definition[2,38] name="z" value="z" url[7,11] title[13,36]
    children[1]: Paragraph[42,46]
      children: LinkReference[42,45] name="z" value="z"
        children: Text[43,44] value="z"
```

## prints {"mode":"beautify"}: code

```
> [z]: /url "first&#10;&amp;gt; second"
>
> [z]
```

## prints {"mode":"copy"}: code

```
> [z]: /url "first
> &amp;gt; second"
>
> [z]

```
