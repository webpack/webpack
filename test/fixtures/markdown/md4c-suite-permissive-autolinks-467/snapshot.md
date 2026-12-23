## tokenizes: tokens

```
enter:paragraph[0,198] enter:chunk-text[0,197] enter:strong[0,31] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,29] enter:data[2,29] exit:data[2,29] exit:chunk-text[2,29] enter:attention-sequence[29,31] exit:attention-sequence[29,31] exit:strong[0,31] enter:data[31,32] exit:data[31,32] enter:emphasis[32,61] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,60] enter:data[33,60] exit:data[33,60] exit:chunk-text[33,60] enter:attention-sequence[60,61] exit:attention-sequence[60,61] exit:emphasis[32,61] enter:data[61,94] exit:data[61,94] enter:code-text[94,123] enter:code-text-sequence[94,95] exit:code-text-sequence[94,95] enter:code-text-data[95,122] exit:code-text-data[95,122] enter:code-text-sequence[122,123] exit:code-text-sequence[122,123] exit:code-text[94,123] enter:data[123,124] exit:data[123,124] enter:link[124,163] enter:label-link[124,134] enter:label-marker[124,125] exit:label-marker[124,125] enter:label-text[125,133] enter:chunk-text[125,133] enter:data[125,133] exit:data[125,133] exit:chunk-text[125,133] exit:label-text[125,133] enter:label-marker[133,134] exit:label-marker[133,134] exit:label-link[124,134] enter:resource[134,163] enter:resource-destination[135,162] exit:resource-destination[135,162] exit:resource[134,163] exit:link[124,163] enter:data[163,191] exit:data[163,191] enter:code-text[191,197] enter:code-text-sequence[191,192] exit:code-text-sequence[191,192] enter:code-text-data[192,196] exit:code-text-data[192,196] enter:code-text-sequence[196,197] exit:code-text-sequence[196,197] exit:code-text[191,197] exit:chunk-text[0,197] exit:paragraph[0,198] end=198
```

## parses: tree

```
Root[0,198]
  children: Paragraph[0,198]
    children[0]: Strong[0,31]
      children: Text[2,29] value="https://example.org/a?x=%20"
    children[1]: Text[31,32] value="\n"
    children[2]: Emphasis[32,61]
      children: Text[33,60] value="https://example.org/a?x=%20"
    children[3]: Text[61,62] value="\n"
    children[4]: Text[62,93] value="~~https://example.org/a?x=%20~~"
    children[5]: Text[93,94] value="\n"
    children[6]: InlineCode[94,123] value="https://example.org/a?x=%20"
    children[7]: Text[123,124] value="\n"
    children[8]: Link[124,163] url[135,162]
      children: Text[125,133] value="explicit"
    children[9]: Text[163,164] value="\n"
    children[10]: Text[164,191] value="https://example.org/a?x=%20"
    children[11]: InlineCode[191,197] value="code"
```

## prints {"mode":"beautify"}: code

```
**https://example.org/a?x=%20**
*https://example.org/a?x=%20*
~~https://example.org/a?x=%20~~
`https://example.org/a?x=%20`
[explicit](https://example.org/a?x=%20)
https://example.org/a?x=%20`code`
```

## prints {"mode":"copy"}: code

```
**https://example.org/a?x=%20**
*https://example.org/a?x=%20*
~~https://example.org/a?x=%20~~
`https://example.org/a?x=%20`
[explicit](https://example.org/a?x=%20)
https://example.org/a?x=%20`code`

```
