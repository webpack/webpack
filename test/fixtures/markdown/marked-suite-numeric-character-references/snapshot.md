## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,13] exit:data[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,30] enter:chunk-text[15,29] enter:data[15,29] exit:data[15,29] exit:chunk-text[15,29] exit:paragraph[15,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,36] enter:chunk-text[31,35] enter:data[31,35] exit:data[31,35] exit:chunk-text[31,35] exit:paragraph[31,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,48] enter:chunk-text[37,47] enter:data[37,47] exit:data[37,47] exit:chunk-text[37,47] exit:paragraph[37,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:paragraph[49,57] enter:chunk-text[49,56] enter:code-text[49,56] enter:code-text-sequence[49,50] exit:code-text-sequence[49,50] enter:code-text-data[50,55] exit:code-text-data[50,55] enter:code-text-sequence[55,56] exit:code-text-sequence[55,56] exit:code-text[49,56] exit:chunk-text[49,56] exit:paragraph[49,57] enter:line-ending-blank[57,58] exit:line-ending-blank[57,58] enter:paragraph[58,78] enter:chunk-text[58,77] enter:data[58,77] exit:data[58,77] exit:chunk-text[58,77] exit:paragraph[58,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,111] enter:chunk-text[79,110] enter:data[79,110] exit:data[79,110] exit:chunk-text[79,110] exit:paragraph[79,111] end=111
```

## parses: tree

```
Root[0,111]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,5] value="#"
    children[1]: Text[5,6] value=" "
    children[2]: Text[6,13] value="Ӓ"
  children[1]: Paragraph[15,30]
    children[0]: Text[15,21] value="\""
    children[1]: Text[21,22] value=" "
    children[2]: Text[22,29] value="ಫ"
  children[2]: Paragraph[31,36]
    children: Text[31,35] value="�"
  children[3]: Paragraph[37,48]
    children: Text[37,47] value="&#abcdef0;"
  children[4]: Paragraph[49,57]
    children: InlineCode[49,56] value="&#35;"
  children[5]: Paragraph[58,78]
    children[0]: Text[58,63] value="&"
    children[1]: Text[63,68] value="amp; "
    children[2]: Text[68,74] value="&"
    children[3]: Text[74,77] value="lt;"
  children[6]: Paragraph[79,111]
    children[0]: Text[79,80] value="&"
    children[1]: Text[80,85] value="#"
    children[2]: Text[85,92] value="35; &co"
    children[3]: Text[92,98] value="p"
    children[4]: Text[98,105] value="y; &amp"
    children[5]: Text[105,110] value=";"
```

## prints {"mode":"beautify"}: code

```
&#35; &#1234;

&#X22; &#xcab;

&#0;

&#abcdef0;

`&#35;`

&#38;amp; &#x26;lt;

&&#35;35; &co&#112;y; &amp&#59;
```

## prints {"mode":"copy"}: code

```
&#35; &#1234;

&#X22; &#xcab;

&#0;

&#abcdef0;

`&#35;`

&#38;amp; &#x26;lt;

&&#35;35; &co&#112;y; &amp&#59;

```
