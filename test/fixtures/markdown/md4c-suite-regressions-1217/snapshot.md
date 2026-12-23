## tokenizes: tokens

```
enter:code-indented[0,14] exit:code-indented[0,14] enter:block-quote[14,30] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,23] enter:data[16,23] exit:data[16,23] exit:chunk-text[16,23] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] exit:block-quote[14,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Code[0,14] value="codeblock\n" indented
  children[1]: Blockquote[14,30]
    children: Paragraph[16,30]
      children[0]: Text[16,23] value="[!note]"
      children[1]: Text[23,24] value="\n"
      children[2]: Text[26,29] value="foo"
```

## prints {"mode":"beautify"}: code

```
    codeblock

> [!note]
> foo
```

## prints {"mode":"copy"}: code

```
    codeblock
> [!note]
> foo

```
