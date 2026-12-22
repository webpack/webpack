## tokenizes: tokens

```
enter:block-quote[0,195] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,65] enter:data[2,65] exit:data[2,65] exit:chunk-text[2,65] enter:block-quote-prefix[66,68] exit:block-quote-prefix[66,68] enter:chunk-text[68,143] enter:data[68,104] exit:data[68,104] enter:html-text[104,111] exit:html-text[104,111] enter:data[111,143] exit:data[111,143] exit:chunk-text[68,143] enter:block-quote-prefix[144,146] exit:block-quote-prefix[144,146] enter:chunk-text[146,194] enter:data[146,158] exit:data[146,158] enter:code-text[158,165] enter:code-text-sequence[158,159] exit:code-text-sequence[158,159] enter:code-text-data[159,164] exit:code-text-data[159,164] enter:code-text-sequence[164,165] exit:code-text-sequence[164,165] exit:code-text[158,165] enter:data[165,194] exit:data[165,194] exit:chunk-text[146,194] exit:block-quote[0,195] end=195
```

## parses: tree

```
Root[0,195]
  children: Blockquote[0,195]
    children: Paragraph[2,195]
      children[0]: Text[2,60] value="Note: Though you should not rely on this, all pointers to "
      children[1]: Html[60,100] value="<abbr\ntitle=\"Dynamically Sized Types\">"
      children[2]: Text[100,104] value="DSTs"
      children[3]: Html[104,111] value="</abbr>"
      children[4]: Text[111,143] value=" are currently twice the size of"
      children[5]: Text[143,144] value="\n"
      children[6]: Text[146,158] value="the size of "
      children[7]: InlineCode[158,165] value="usize"
      children[8]: Text[165,194] value=" and have the same alignment."
```

## prints {"mode":"beautify"}: code

```
> Note: Though you should not rely on this, all pointers to <abbr
> title="Dynamically Sized Types">DSTs</abbr> are currently twice the size of
> the size of `usize` and have the same alignment.

```
