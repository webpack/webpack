## tokenizes: tokens

```
enter:block-quote[0,196] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,97] enter:data[2,97] exit:data[2,97] exit:chunk-text[2,97] enter:block-quote-prefix[98,100] exit:block-quote-prefix[98,100] enter:chunk-text[100,195] enter:data[100,195] exit:data[100,195] exit:chunk-text[100,195] exit:block-quote[0,196] end=196
```

## parses: tree

```
Root[0,196]
  children: Blockquote[0,196]
    children: Paragraph[2,196]
      children[0]: Text[2,97] value="This is a long long long long long long long long long long long long long long long paragraph."
      children[1]: Text[97,98] value="\n"
      children[2]: Text[100,195] value="This is a long long long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
> This is a long long long long long long long long long long long long long long long paragraph.
> This is a long long long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"copy"}: code

```
> This is a long long long long long long long long long long long long long long long paragraph.
> This is a long long long long long long long long long long long long long long long paragraph.

```
