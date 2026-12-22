## tokenizes: tokens

```
enter:code-indented[0,24] exit:code-indented[0,24] enter:paragraph[24,26] enter:chunk-text[24,25] enter:data[24,25] exit:data[24,25] exit:chunk-text[24,25] exit:paragraph[24,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,45] enter:chunk-text[27,44] enter:data[27,44] exit:data[27,44] exit:chunk-text[27,44] exit:paragraph[27,45] enter:code-fenced[45,55] enter:code-fenced-fence[45,49] enter:code-fenced-fence-sequence[45,48] exit:code-fenced-fence-sequence[45,48] exit:code-fenced-fence[45,49] enter:code-fenced-value[49,51] exit:code-fenced-value[49,51] enter:code-fenced-fence[51,55] enter:code-fenced-fence-sequence[51,54] exit:code-fenced-fence-sequence[51,54] exit:code-fenced-fence[51,55] exit:code-fenced[45,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:atx-heading[56,68] enter:atx-heading-sequence[56,59] exit:atx-heading-sequence[56,59] enter:atx-heading-text[60,67] enter:chunk-text[60,67] enter:data[60,67] exit:data[60,67] exit:chunk-text[60,67] exit:atx-heading-text[60,67] exit:atx-heading[56,68] enter:paragraph[68,70] enter:chunk-text[68,69] enter:data[68,69] exit:data[68,69] exit:chunk-text[68,69] exit:paragraph[68,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:html-flow[71,80] exit:html-flow[71,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Code[0,24] value="indented code block\n" indented
  children[1]: Paragraph[24,26]
    children: Text[24,25] value="="
  children[2]: Paragraph[27,45]
    children: Text[27,44] value="fenced code block"
  children[3]: Code[45,55] value="=\n"
  children[4]: Heading[56,68] value=3
    children: Text[60,67] value="heading"
  children[5]: Paragraph[68,70]
    children: Text[68,69] value="="
  children[6]: Html[71,80] value="<html>\n=\n"
```

## prints {"mode":"beautify"}: code

````
    indented code block

\=

fenced code block

```
=
```

### heading

\=

<html>
=

````

## prints {"mode":"copy"}: code

````
    indented code block
=

fenced code block
```
=
```

### heading
=

<html>
=

````
