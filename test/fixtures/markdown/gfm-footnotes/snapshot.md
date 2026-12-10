## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,18] exit:data[0,18] enter:data[18,23] exit:data[18,23] exit:chunk-text[0,23] exit:paragraph[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,55] enter:chunk-text[25,54] enter:data[25,43] exit:data[25,43] enter:data[43,54] exit:data[43,54] exit:chunk-text[25,54] exit:paragraph[25,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,76] enter:chunk-text[56,75] enter:data[56,75] exit:data[56,75] exit:chunk-text[56,75] exit:paragraph[56,76] end=76
```

## parses: tree

```
Root[0,76]
  children[0]: Paragraph[0,24]
    children: Text[0,23] value="Here is a footnote[^1]."
  children[1]: Paragraph[25,55]
    children: Text[25,54] value="Missing stays text[^missing]."
  children[2]: Paragraph[56,76]
    children: Text[56,75] value="[^1]: Footnote body"
```

## prints {"mode":"minify"}: code

```
Here is a footnote[^1].

Missing stays text[^missing].

[^1]: Footnote body
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,76]
  children[0]: Paragraph[0,24]
    children[0]: Text[0,18] value="Here is a footnote"
    children[1]: FootnoteReference[18,22] name="1" value="1"
    children[2]: Text[22,23] value="."
  children[1]: Paragraph[25,55]
    children: Text[25,54] value="Missing stays text[^missing]."
  children[2]: FootnoteDefinition[56,76] name="1" value="1"
    children: Paragraph[62,76]
      children: Text[62,75] value="Footnote body"
```

## prints {"mode":"beautify"}: code

```
Here is a footnote[^1].

Missing stays text[^missing].

[^1]: Footnote body
```
