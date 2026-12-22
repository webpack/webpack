## tokenizes: tokens

```
enter:block-quote[0,124] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] enter:chunk-text[16,18] enter:data[16,18] exit:data[16,18] exit:chunk-text[16,18] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,35] enter:data[22,35] exit:data[22,35] exit:chunk-text[22,35] enter:chunk-text[36,38] enter:data[36,38] exit:data[36,38] exit:chunk-text[36,38] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:block-quote-prefix[40,42] exit:block-quote-prefix[40,42] enter:chunk-text[42,51] enter:data[42,51] exit:data[42,51] exit:chunk-text[42,51] enter:block-quote-prefix[52,54] exit:block-quote-prefix[52,54] enter:chunk-text[54,56] enter:data[54,56] exit:data[54,56] exit:chunk-text[54,56] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:block-quote-prefix[58,60] exit:block-quote-prefix[58,60] enter:chunk-text[60,69] enter:data[60,69] exit:data[60,69] exit:chunk-text[60,69] enter:block-quote-prefix[70,72] exit:block-quote-prefix[70,72] enter:chunk-text[72,74] enter:data[72,74] exit:data[72,74] exit:chunk-text[72,74] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:block-quote-prefix[76,78] exit:block-quote-prefix[76,78] enter:chunk-text[78,91] enter:data[78,91] exit:data[78,91] exit:chunk-text[78,91] enter:chunk-text[92,94] enter:data[92,94] exit:data[92,94] exit:chunk-text[92,94] enter:block-quote-prefix[95,97] exit:block-quote-prefix[95,97] enter:chunk-text[97,120] enter:data[97,120] exit:data[97,120] exit:chunk-text[97,120] enter:chunk-text[121,123] enter:data[121,123] exit:data[121,123] exit:chunk-text[121,123] exit:block-quote[0,124] end=124
```

## parses: tree

```
Root[0,124]
  children[0]: Blockquote[0,19]
    children: Paragraph[2,19]
      children[0]: Text[2,15] value="not heading 1"
      children[1]: Text[15,16] value="\n"
      children[2]: Text[16,18] value="=="
  children[1]: Blockquote[20,39]
    children: Paragraph[22,39]
      children[0]: Text[22,35] value="not heading 2"
      children[1]: Text[35,36] value="\n"
      children[2]: Text[36,38] value="--"
  children[2]: Blockquote[40,57]
    children: Heading[42,57] value=1 setext
      children: Text[42,51] value="heading 1"
  children[3]: Blockquote[58,75]
    children: Heading[60,75] value=2 setext
      children: Text[60,69] value="heading 2"
  children[4]: Blockquote[76,124]
    children: Paragraph[78,124]
      children[0]: Text[78,91] value="not heading 1"
      children[1]: Text[91,92] value="\n"
      children[2]: Text[92,94] value="=="
      children[3]: Text[94,95] value="\n"
      children[4]: Text[97,118] value="not heading 2 with br"
      children[5]: Break[118,121]
      children[6]: Text[121,123] value="--"
```

## prints {"mode":"beautify"}: code

```
> not heading 1
> \=\=

> not heading 2
> \-\-

> heading 1
> ===

> heading 2
> ---

> not heading 1
> \=\=
> not heading 2 with br\
> \-\-
```

## prints {"mode":"copy"}: code

```
> not heading 1
==

> not heading 2
--

> heading 1
> ==

> heading 2
> --

> not heading 1
==
> not heading 2 with br  
--

```
