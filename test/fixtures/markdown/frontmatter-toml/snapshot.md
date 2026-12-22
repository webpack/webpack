## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,20] exit:data[0,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:atx-heading[22,30] enter:atx-heading-sequence[22,23] exit:atx-heading-sequence[22,23] enter:atx-heading-text[24,29] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] exit:atx-heading-text[24,29] exit:atx-heading[22,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Paragraph[0,21]
    children[0]: Text[0,3] value="+++"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,16] value="title = \"hi\""
    children[3]: Text[16,17] value="\n"
    children[4]: Text[17,20] value="+++"
  children[1]: Heading[22,30] value=1
    children: Text[24,29] value="After"
```

## prints {"mode":"beautify"}: code

```
+++
title = "hi"
+++

# After
```

## prints {"mode":"copy"}: code

```
+++
title = "hi"
+++

# After

```

## parses {"entry":"parseMarkdown","options":{"frontmatter":"toml"}}: tree

```
Root[0,30]
  children[0]: Frontmatter[0,21] name="toml" value="title = \"hi\""
  children[1]: Heading[22,30] value=1
    children: Text[24,29] value="After"
```

## parses {"entry":"parseMarkdown","options":{"frontmatter":["yaml","toml","yaml"]}}: tree

```
Root[0,30]
  children[0]: Frontmatter[0,21] name="toml" value="title = \"hi\""
  children[1]: Heading[22,30] value=1
    children: Text[24,29] value="After"
```
