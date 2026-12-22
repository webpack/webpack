## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,42] enter:chunk-text[13,42] enter:data[13,19] exit:data[13,19] enter:emphasis[19,36] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,35] enter:data[20,24] exit:data[20,24] enter:strong[24,31] enter:attention-sequence[24,26] exit:attention-sequence[24,26] enter:chunk-text[26,29] enter:data[26,29] exit:data[26,29] exit:chunk-text[26,29] enter:attention-sequence[29,31] exit:attention-sequence[29,31] exit:strong[24,31] enter:data[31,32] exit:data[31,32] enter:code-text[32,35] enter:code-text-sequence[32,33] exit:code-text-sequence[32,33] enter:code-text-data[33,34] exit:code-text-data[33,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[32,35] exit:chunk-text[20,35] enter:attention-sequence[35,36] exit:attention-sequence[35,36] exit:emphasis[19,36] enter:data[36,37] exit:data[36,37] enter:data[37,42] exit:data[37,42] exit:chunk-text[13,42] exit:paragraph[13,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,42]
    children: LinkReference[13,42] name="ref" value="ref"
      children[0]: Text[14,19] value="link "
      children[1]: Emphasis[19,36]
        children[0]: Text[20,24] value="foo "
        children[1]: Strong[24,31]
          children: Text[26,29] value="bar"
        children[2]: Text[31,32] value=" "
        children[3]: InlineCode[32,35] value="#"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[link *foo **bar** `#`*][ref]
```
