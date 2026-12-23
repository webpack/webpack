## tokenizes: tokens

```
enter:paragraph[0,60] enter:chunk-text[0,59] enter:data[0,12] exit:data[0,12] enter:data[12,20] exit:data[12,20] enter:data[20,29] exit:data[20,29] enter:data[29,42] exit:data[29,42] enter:data[42,59] exit:data[42,59] exit:chunk-text[0,59] exit:paragraph[0,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,91] enter:chunk-text[61,90] enter:data[61,90] exit:data[61,90] exit:chunk-text[61,90] exit:paragraph[61,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:paragraph[92,114] enter:chunk-text[92,113] enter:data[92,113] exit:data[92,113] exit:chunk-text[92,113] exit:paragraph[92,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,133] enter:chunk-text[115,132] enter:data[115,132] exit:data[115,132] exit:chunk-text[115,132] exit:paragraph[115,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:paragraph[134,148] enter:chunk-text[134,147] enter:data[134,147] exit:data[134,147] exit:chunk-text[134,147] exit:paragraph[134,148] enter:block-quote[148,166] enter:block-quote-prefix[149,151] exit:block-quote-prefix[149,151] enter:chunk-text[151,165] enter:data[151,165] exit:data[151,165] exit:chunk-text[151,165] exit:block-quote[148,166] enter:line-ending-blank[166,167] exit:line-ending-blank[166,167] enter:paragraph[167,207] enter:chunk-text[167,206] enter:data[167,206] exit:data[167,206] exit:chunk-text[167,206] exit:paragraph[167,207] end=207
```

## parses: tree

```
Root[0,207]
  children[0]: Paragraph[0,60]
    children[0]: Text[0,12] value="[^not-code] "
    children[1]: LinkReference[12,19] name="^code" value="^code"
      children: Text[13,18] value="^code"
    children[2]: Text[19,59] value=" [^quote] [^not-quote] [^indented-quote]"
  children[1]: Paragraph[61,91]
    children: Text[61,90] value="[^not-code]:         not code"
  children[2]: Definition[92,114] name="^code" value="^code" url[109,113]
  children[3]: Paragraph[115,133]
    children: Text[115,132] value="[^quote]: > quote"
  children[4]: Paragraph[134,148]
    children: Text[134,147] value="[^not-quote]:"
  children[5]: Blockquote[148,166]
    children: Paragraph[151,166]
      children: Text[151,165] value="external quote"
  children[6]: Paragraph[167,207]
    children[0]: Text[167,185] value="[^indented-quote]:"
    children[1]: Text[185,186] value="\n"
    children[2]: Text[190,206] value="> indented quote"
```

## prints {"mode":"beautify"}: code

```
[^not-code] [^code] [^quote] [^not-quote] [^indented-quote]

[^not-code]:         not code

[^code]: code

[^quote]: > quote

[^not-quote]:

> external quote

[^indented-quote]:
\> indented quote
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^not-code] [^code] [^quote] [^not-quote] [^indented-quote]

[^not-code]: not code

[^code]:
        code

[^quote]: > quote

[^not-quote]:

> external quote

[^indented-quote]: > indented quote
```

## prints {"mode":"copy"}: code

```
[^not-code] [^code] [^quote] [^not-quote] [^indented-quote]

[^not-code]:         not code

[^code]:
        code

[^quote]: > quote

[^not-quote]:
 > external quote

[^indented-quote]:
    > indented quote

```
