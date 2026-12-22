## tokenizes: tokens

```
enter:paragraph[0,90] enter:chunk-text[0,89] enter:data[0,87] exit:data[0,87] enter:character-escape[87,89] exit:character-escape[87,89] exit:chunk-text[0,89] exit:paragraph[0,90] end=90
```

## parses: tree

```
Root[0,90]
  children: Paragraph[0,90]
    children[0]: Text[0,24] value="https://example.org/?a=b"
    children[1]: Text[24,29] value="&"
    children[2]: Text[29,30] value="\n"
    children[3]: Text[30,54] value="https://example.org/?a=b"
    children[4]: Text[54,59] value="&"
    children[5]: Text[59,64] value="&"
    children[6]: Text[64,65] value="."
    children[7]: Text[65,66] value="\n"
    children[8]: Text[66,87] value="https://example.org/a"
    children[9]: Text[87,89] value="."
```

## prints {"mode":"beautify"}: code

```
https://example.org/?a=b&amp;
https://example.org/?a=b&amp;&amp;.
https://example.org/a\.
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[https://example.org/?a=b](https://example.org/?a=b)&amp;
[https://example.org/?a=b](https://example.org/?a=b)&amp;&amp;.
https://example.org/a\.
```

## prints {"mode":"copy"}: code

```
https://example.org/?a=b&amp;
https://example.org/?a=b&amp;&amp;.
https://example.org/a\.

```
