## tokenizes: tokens

```
enter:atx-heading[0,32] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,31] enter:chunk-text[2,31] enter:data[2,31] exit:data[2,31] exit:chunk-text[2,31] exit:atx-heading-text[2,31] exit:atx-heading[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,35] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] exit:paragraph[33,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:thematic-break[36,40] exit:thematic-break[36,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:atx-heading[41,65] enter:atx-heading-sequence[41,42] exit:atx-heading-sequence[41,42] enter:atx-heading-text[43,64] enter:chunk-text[43,64] enter:data[43,64] exit:data[43,64] exit:chunk-text[43,64] exit:atx-heading-text[43,64] exit:atx-heading[41,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,73] enter:chunk-text[66,72] enter:data[66,72] exit:data[66,72] exit:chunk-text[66,72] exit:paragraph[66,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,84] enter:chunk-text[74,83] enter:data[74,83] exit:data[74,83] exit:chunk-text[74,83] exit:paragraph[74,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,92] enter:chunk-text[85,91] enter:data[85,91] exit:data[85,91] exit:chunk-text[85,91] exit:paragraph[85,92] enter:line-ending-blank[92,93] exit:line-ending-blank[92,93] enter:thematic-break[93,97] exit:thematic-break[93,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:atx-heading[98,119] enter:atx-heading-sequence[98,99] exit:atx-heading-sequence[98,99] enter:atx-heading-text[100,118] enter:chunk-text[100,118] enter:data[100,118] exit:data[100,118] exit:chunk-text[100,118] exit:atx-heading-text[100,118] exit:atx-heading[98,119] enter:line-ending-blank[119,120] exit:line-ending-blank[119,120] enter:paragraph[120,129] enter:chunk-text[120,128] enter:data[120,128] exit:data[120,128] exit:chunk-text[120,128] exit:paragraph[120,129] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:paragraph[130,142] enter:chunk-text[130,141] enter:data[130,141] exit:data[130,141] exit:chunk-text[130,141] exit:paragraph[130,142] end=142
```

## parses: tree

```
Root[0,142]
  children[0]: Heading[0,32] value=1
    children: Text[2,31] value="linebreak after opening brace"
  children[1]: Paragraph[33,35]
    children: Text[33,34] value="{"
  children[2]: ThematicBreak[36,40]
  children[3]: Heading[41,65] value=1
    children: Text[43,64] value="including empty lines"
  children[4]: Paragraph[66,73]
    children: Text[66,72] value="{{ foo"
  children[5]: Paragraph[74,84]
    children: Text[74,83] value="bar   baz"
  children[6]: Paragraph[85,92]
    children: Text[85,91] value="qux }}"
  children[7]: ThematicBreak[93,97]
  children[8]: Heading[98,119] value=1
    children: Text[100,118] value="line break after %"
  children[9]: Paragraph[120,129]
    children: Text[120,128] value="{% foo %"
  children[10]: Paragraph[130,142]
    children: Text[130,141] value="bar  baz %}"
```

## prints {"mode":"beautify"}: code

```
# linebreak after opening brace

{

***

# including empty lines

{{ foo

bar   baz

qux }}

***

# line break after %

{% foo %

bar  baz %}
```

## prints {"mode":"copy"}: code

```
# linebreak after opening brace

{

---

# including empty lines

{{ foo

bar   baz

qux }}

---

# line break after %

{% foo %

bar  baz %}

```
