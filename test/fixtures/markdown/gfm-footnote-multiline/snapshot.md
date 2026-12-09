## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,3] exit:data[0,3] enter:data[3,7] exit:data[3,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,21] enter:chunk-text[9,20] enter:data[9,20] exit:data[9,20] exit:chunk-text[9,20] exit:paragraph[9,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:code-indented[22,43] exit:code-indented[22,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,3] value="See"
    children[1]: LinkReference[3,7] name="^1" value="^1"
      children: Text[4,6] value="^1"
  children[1]: Definition[9,21] name="^1" value="^1" url[15,20]
  children[2]: Code[22,43] value="second paragraph\n" indented
```

## prints {"mode":"minify"}: code

```
See[^1]

[^1]: first


    second paragraph
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
See[^1]

[^1]: first

    second paragraph
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,43]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,3] value="See"
    children[1]: FootnoteReference[3,7] name="1" value="1"
  children[1]: FootnoteDefinition[9,43] name="1" value="1"
    children[0]: Paragraph[15,21]
      children: Text[15,20] value="first"
    children[1]: Paragraph[26,43]
      children: Text[26,42] value="second paragraph"
```
