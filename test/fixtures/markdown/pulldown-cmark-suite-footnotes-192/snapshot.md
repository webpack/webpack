## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,10] exit:data[0,10] enter:data[10,17] exit:data[10,17] enter:data[17,25] exit:data[17,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,35] enter:chunk-text[27,34] enter:data[27,34] exit:data[27,34] exit:chunk-text[27,34] exit:paragraph[27,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:code-indented[40,76] exit:code-indented[40,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,118] enter:chunk-text[77,117] enter:data[77,117] exit:data[77,117] exit:chunk-text[77,117] exit:paragraph[77,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:line-ending-blank[119,120] exit:line-ending-blank[119,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:line-ending-blank[121,122] exit:line-ending-blank[121,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:code-indented[123,166] exit:code-indented[123,166] end=166
```

## parses: tree

```
Root[0,166]
  children[0]: Paragraph[0,26]
    children: Text[0,25] value="Footnotes [^one] [^many]."
  children[1]: Paragraph[27,35]
    children: Text[27,34] value="[^one]:"
  children[2]: Code[40,76] value="first paragraph inside footnote\n" indented
  children[3]: Paragraph[77,118]
    children: Text[77,117] value="[^many]: first paragraph inside footnote"
  children[4]: Code[123,166] value="second paragraph still inside footnote\n" indented
```

## prints {"mode":"beautify"}: code

```
Footnotes [^one] [^many].

[^one]:

    first paragraph inside footnote

[^many]: first paragraph inside footnote

    second paragraph still inside footnote
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Footnotes [^one] [^many].

[^one]: first paragraph inside footnote

[^many]: first paragraph inside footnote

    second paragraph still inside footnote
```

## prints {"mode":"copy"}: code

```
Footnotes [^one] [^many].

[^one]:





    first paragraph inside footnote

[^many]: first paragraph inside footnote





    second paragraph still inside footnote

```
