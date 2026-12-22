## tokenizes: tokens

```
enter:paragraph[0,51] enter:chunk-text[0,50] enter:data[0,36] exit:data[0,36] enter:data[36,50] exit:data[36,50] exit:chunk-text[0,50] exit:paragraph[0,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,151] enter:chunk-text[52,150] enter:data[52,79] exit:data[52,79] enter:data[79,137] exit:data[79,137] enter:data[137,150] exit:data[137,150] exit:chunk-text[52,150] exit:paragraph[52,151] enter:line-ending-blank[151,152] exit:line-ending-blank[151,152] enter:paragraph[152,220] enter:chunk-text[152,219] enter:data[152,219] exit:data[152,219] exit:chunk-text[152,219] exit:paragraph[152,220] end=220
```

## parses: tree

```
Root[0,220]
  children[0]: Paragraph[0,51]
    children: Text[0,50] value="This is some text. It has a footnote[^a-footnote]."
  children[1]: Paragraph[52,151]
    children: Text[52,150] value="This footnote is referenced[^a-footnote] multiple times, in lots of different places.[^a-footnote]"
  children[2]: Paragraph[152,220]
    children: Text[152,219] value="[^a-footnote]: This footnote definition should have three backrefs."
```

## prints {"mode":"beautify"}: code

```
This is some text. It has a footnote[^a-footnote].

This footnote is referenced[^a-footnote] multiple times, in lots of different places.[^a-footnote]

[^a-footnote]: This footnote definition should have three backrefs.
```

## prints {"mode":"copy"}: code

```
This is some text. It has a footnote[^a-footnote].

This footnote is referenced[^a-footnote] multiple times, in lots of different places.[^a-footnote]

[^a-footnote]: This footnote definition should have three backrefs.

```
