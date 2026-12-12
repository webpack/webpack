## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:autolink[0,25] enter:autolink-protocol[1,24] exit:autolink-protocol[1,24] exit:autolink[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,47] enter:chunk-text[27,46] enter:autolink[27,46] enter:autolink-email[28,45] exit:autolink-email[28,45] exit:autolink[27,46] exit:chunk-text[27,46] exit:paragraph[27,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,75] enter:chunk-text[48,74] enter:autolink[48,74] enter:autolink-protocol[49,73] exit:autolink-protocol[49,73] exit:autolink[48,74] exit:chunk-text[48,74] exit:paragraph[48,75] end=75
```

## parses: tree

```
Root[0,75]
  children[0]: Paragraph[0,26]
    children: Link[0,25] autolink url[1,24]
      children: Text[1,24] value="https://www.example.com"
  children[1]: Paragraph[27,47]
    children: Link[27,46] autolink email url[28,45]
      children: Text[28,45] value="hello@example.com"
  children[2]: Paragraph[48,75]
    children: Link[48,74] autolink url[49,73]
      children: Text[49,73] value="mailto:hello@example.com"
```

## prints {"mode":"beautify"}: code

```
<https://www.example.com>

<hello@example.com>

<mailto:hello@example.com>
```

## prints {"mode":"copy"}: code

```
<https://www.example.com>

<hello@example.com>

<mailto:hello@example.com>

```
