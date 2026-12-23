## tokenizes: tokens

```
enter:paragraph[0,151] enter:chunk-text[0,150] enter:data[0,84] exit:data[0,84] enter:data[84,96] exit:data[84,96] enter:data[96,150] exit:data[96,150] exit:chunk-text[0,150] exit:paragraph[0,151] enter:line-ending-blank[151,152] exit:line-ending-blank[151,152] enter:paragraph[152,173] enter:chunk-text[152,172] enter:data[152,172] exit:data[152,172] exit:chunk-text[152,172] exit:paragraph[152,173] enter:line-ending-blank[173,174] exit:line-ending-blank[173,174] enter:paragraph[174,197] enter:chunk-text[174,196] enter:data[174,196] exit:data[174,196] exit:chunk-text[174,196] exit:paragraph[174,197] end=197
```

## parses: tree

```
Root[0,197]
  children[0]: Paragraph[0,151]
    children[0]: Text[0,84] value="This is some text. It has two footnotes references, side-by-side without any spaces,"
    children[1]: LinkReference[84,108] name="^footnote2" value="^footnote2"
      children: Text[85,95] value="^footnote1"
    children[2]: Text[108,150] value=" which are definitely not link references."
  children[1]: Definition[152,173] name="^footnote1" value="^footnote1" url[166,172]
  children[2]: Definition[174,197] name="^footnote2" value="^footnote2" url[188,196]
```

## prints {"mode":"beautify"}: code

```
This is some text. It has two footnotes references, side-by-side without any spaces,[^footnote1][^footnote2] which are definitely not link references.

[^footnote1]: Hello.

[^footnote2]: Goodbye.
```

## prints {"mode":"copy"}: code

```
This is some text. It has two footnotes references, side-by-side without any spaces,[^footnote1][^footnote2] which are definitely not link references.

[^footnote1]: Hello.

[^footnote2]: Goodbye.

```
