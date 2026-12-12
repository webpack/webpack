## tokenizes: tokens

```
enter:paragraph[0,454] enter:chunk-text[0,453] enter:data[0,72] exit:data[0,72] enter:code-text[72,91] enter:code-text-sequence[72,73] exit:code-text-sequence[72,73] enter:code-text-data[73,90] exit:code-text-data[73,90] enter:code-text-sequence[90,91] exit:code-text-sequence[90,91] exit:code-text[72,91] enter:data[91,151] exit:data[91,151] enter:code-text[151,165] enter:code-text-sequence[151,152] exit:code-text-sequence[151,152] enter:code-text-data[152,164] exit:code-text-data[152,164] enter:code-text-sequence[164,165] exit:code-text-sequence[164,165] exit:code-text[151,165] enter:data[165,225] exit:data[165,225] enter:code-text[225,242] enter:code-text-sequence[225,226] exit:code-text-sequence[225,226] enter:code-text-data[226,241] exit:code-text-data[226,241] enter:code-text-sequence[241,242] exit:code-text-sequence[241,242] exit:code-text[225,242] enter:data[242,315] exit:data[242,315] enter:code-text[315,326] enter:code-text-sequence[315,316] exit:code-text-sequence[315,316] enter:code-text-data[316,325] exit:code-text-data[316,325] enter:code-text-sequence[325,326] exit:code-text-sequence[325,326] exit:code-text[315,326] enter:data[326,453] exit:data[326,453] exit:chunk-text[0,453] exit:paragraph[0,454] end=454
```

## parses: tree

```
Root[0,454]
  children: Paragraph[0,454]
    children[0]: Text[0,72] value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod "
    children[1]: InlineCode[72,91] value="tempor incididunt"
    children[2]: Text[91,151] value=" ut labore et dolore magna aliqua. Ut enim ad minim veniam, "
    children[3]: InlineCode[151,165] value="quis nostrud"
    children[4]: Text[165,225] value=" exercitation ullamco laboris nisi ut aliquip ex ea commodo "
    children[5]: InlineCode[225,242] value="consequat. Duis"
    children[6]: Text[242,315] value=" aute irure dolor in reprehenderit in voluptate velit esse cillum dolore "
    children[7]: InlineCode[315,326] value="eu fugiat"
    children[8]: Text[326,398] value=" nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in"
    children[9]: Text[398,399] value="\n"
    children[10]: Text[399,453] value="culpa qui officia deserunt mollit anim id est laborum."
```

## prints {"mode":"beautify"}: code

```
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod `tempor incididunt` ut labore et dolore magna aliqua. Ut enim ad minim veniam, `quis nostrud` exercitation ullamco laboris nisi ut aliquip ex ea commodo `consequat. Duis` aute irure dolor in reprehenderit in voluptate velit esse cillum dolore `eu fugiat` nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
culpa qui officia deserunt mollit anim id est laborum.
```

## prints {"mode":"copy"}: code

```
Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod `tempor
incididunt` ut labore et dolore magna aliqua. Ut enim ad minim veniam, `quis
nostrud` exercitation ullamco laboris nisi ut aliquip ex ea commodo `consequat.
Duis` aute irure dolor in reprehenderit in voluptate velit esse cillum dolore `eu
fugiat` nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
culpa qui officia deserunt mollit anim id est laborum.

```
