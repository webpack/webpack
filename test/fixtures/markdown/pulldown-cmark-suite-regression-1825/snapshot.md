## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,15] exit:data[0,15] enter:data[15,22] exit:data[15,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,48] enter:chunk-text[24,47] enter:data[24,40] exit:data[24,40] enter:data[40,47] exit:data[40,47] exit:chunk-text[24,47] exit:paragraph[24,48] enter:line-ending-blank[48,49] exit:line-ending-blank[48,49] enter:paragraph[49,128] enter:chunk-text[49,127] enter:data[49,127] exit:data[49,127] exit:chunk-text[49,127] exit:paragraph[49,128] end=128
```

## parses: tree

```
Root[0,128]
  children[0]: Definition[0,23] name="linkme-3" value="linkme-3" url[15,22]
  children[1]: Definition[24,48] name="linkme-4" value="linkme-4" url[40,47]
  children[2]: Paragraph[49,128]
    children: Text[49,127] value="GFM footnotes can interrupt link defs if they have three spaces, but not four."
```

## prints {"mode":"beautify"}: code

```
[linkme-3]: [^foo]:

[linkme-4]: [^bar]:

GFM footnotes can interrupt link defs if they have three spaces, but not four.
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[linkme-3]:

[^foo]:

[linkme-4]: [^bar]:

GFM footnotes can interrupt link defs if they have three spaces, but not four.
```

## prints {"mode":"copy"}: code

```
[linkme-3]:
   [^foo]:

[linkme-4]:
    [^bar]:

GFM footnotes can interrupt link defs if they have three spaces, but not four.

```
