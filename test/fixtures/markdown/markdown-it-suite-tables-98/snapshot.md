## tokenizes: tokens

```
enter:block-quote[0,38] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,19] enter:data[12,19] exit:data[12,19] exit:chunk-text[12,19] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,29] enter:data[22,29] exit:data[22,29] exit:chunk-text[22,29] enter:chunk-text[30,37] enter:data[30,37] exit:data[30,37] exit:chunk-text[30,37] exit:block-quote[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: Blockquote[0,38]
    children: Paragraph[2,38]
      children[0]: Text[2,9] value="foo|foo"
      children[1]: Text[9,10] value="\n"
      children[2]: Text[12,19] value="---|---"
      children[3]: Text[19,20] value="\n"
      children[4]: Text[22,29] value="bar|bar"
      children[5]: Text[29,30] value="\n"
      children[6]: Text[30,37] value="baz|baz"
```

## prints {"mode":"beautify"}: code

```
> foo|foo
> ---|---
> bar|bar
> baz|baz
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | foo | foo |
> | --- | --- |
> | bar | bar |

baz|baz
```

## prints {"mode":"copy"}: code

```
> foo|foo
> ---|---
> bar|bar
baz|baz

```
