## tokenizes: tokens

```
enter:paragraph[0,44] enter:chunk-text[0,43] enter:data[0,10] exit:data[0,10] enter:html-text[10,24] exit:html-text[10,24] enter:data[24,28] exit:data[24,28] enter:html-text[28,43] exit:html-text[28,43] exit:chunk-text[0,43] exit:paragraph[0,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:list-unordered[45,91] enter:list-item[45,91] enter:list-item-prefix[45,46] enter:list-item-marker[45,46] exit:list-item-marker[45,46] exit:list-item-prefix[45,46] enter:chunk-text[47,56] enter:data[47,56] exit:data[47,56] exit:chunk-text[47,56] enter:chunk-text[57,90] enter:html-text[57,71] exit:html-text[57,71] enter:data[71,75] exit:data[71,75] enter:html-text[75,90] exit:html-text[75,90] exit:chunk-text[57,90] exit:list-item[45,91] exit:list-unordered[45,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:block-quote[92,134] enter:block-quote-prefix[92,94] exit:block-quote-prefix[92,94] enter:chunk-text[94,99] enter:data[94,99] exit:data[94,99] exit:chunk-text[94,99] enter:chunk-text[100,133] enter:html-text[100,114] exit:html-text[100,114] enter:data[114,118] exit:data[114,118] enter:html-text[118,133] exit:html-text[118,133] exit:chunk-text[100,133] exit:block-quote[92,134] enter:line-ending-blank[134,135] exit:line-ending-blank[134,135] enter:paragraph[135,145] enter:chunk-text[135,144] enter:data[135,144] exit:data[135,144] exit:chunk-text[135,144] exit:paragraph[135,145] enter:html-flow[145,173] exit:html-flow[145,173] enter:line-ending-blank[173,174] exit:line-ending-blank[173,174] enter:list-unordered[174,186] enter:list-item[174,186] enter:list-item-prefix[174,175] enter:list-item-marker[174,175] exit:list-item-marker[174,175] exit:list-item-prefix[174,175] enter:chunk-text[176,185] enter:data[176,185] exit:data[176,185] exit:chunk-text[176,185] exit:list-item[174,186] exit:list-unordered[174,186] enter:html-flow[186,214] exit:html-flow[186,214] enter:line-ending-blank[214,215] exit:line-ending-blank[214,215] enter:paragraph[215,267] enter:chunk-text[215,266] enter:data[215,233] exit:data[215,233] enter:html-text[233,247] exit:html-text[233,247] enter:data[247,251] exit:data[247,251] enter:html-text[251,266] exit:html-text[251,266] exit:chunk-text[215,266] exit:paragraph[215,267] end=267
```

## parses: tree

```
Root[0,267]
  children[0]: Paragraph[0,44]
    children[0]: Text[0,9] value="Paragraph"
    children[1]: Text[9,10] value="\n"
    children[2]: Html[10,24] value="<preview-card>"
    children[3]: Text[24,28] value="text"
    children[4]: Html[28,43] value="</preview-card>"
  children[1]: List[45,91]
    children: ListItem[45,91]
      children: Paragraph[47,91]
        children[0]: Text[47,56] value="list item"
        children[1]: Text[56,57] value="\n"
        children[2]: Html[57,71] value="<preview-card>"
        children[3]: Text[71,75] value="text"
        children[4]: Html[75,90] value="</preview-card>"
  children[2]: Blockquote[92,134]
    children: Paragraph[94,134]
      children[0]: Text[94,99] value="quote"
      children[1]: Text[99,100] value="\n"
      children[2]: Html[100,114] value="<preview-card>"
      children[3]: Text[114,118] value="text"
      children[4]: Html[118,133] value="</preview-card>"
  children[3]: Paragraph[135,145]
    children: Text[135,144] value="Paragraph"
  children[4]: Html[145,173] value="<pre\nclass=\"x\">\ncode\n</pre>\n"
  children[5]: List[174,186]
    children: ListItem[174,186]
      children: Paragraph[176,186]
        children: Text[176,185] value="list item"
  children[6]: Html[186,214] value="<pre\nclass=\"x\">\ncode\n</pre>\n"
  children[7]: Paragraph[215,267]
    children[0]: Text[215,220] value="| a |"
    children[1]: Text[220,221] value="\n"
    children[2]: Text[221,226] value="| - |"
    children[3]: Text[226,227] value="\n"
    children[4]: Text[227,232] value="| b |"
    children[5]: Text[232,233] value="\n"
    children[6]: Html[233,247] value="<preview-card>"
    children[7]: Text[247,251] value="text"
    children[8]: Html[251,266] value="</preview-card>"
```

## prints {"mode":"beautify"}: code

```
Paragraph
<preview-card>text</preview-card>

- list item
  <preview-card>text</preview-card>

> quote
> <preview-card>text</preview-card>

Paragraph

<pre
class="x">
code
</pre>

- list item

<pre
class="x">
code
</pre>

| a |
| - |
| b |
<preview-card>text</preview-card>

```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Paragraph
<preview-card>text</preview-card>

- list item
  <preview-card>text</preview-card>

> quote
> <preview-card>text</preview-card>

Paragraph

<pre
class="x">
code
</pre>

- list item

<pre
class="x">
code
</pre>

| a |
| --- |
| b |
| <preview-card>text</preview-card> |

```

## prints {"mode":"copy"}: code

```
Paragraph
<preview-card>text</preview-card>

- list item
<preview-card>text</preview-card>

> quote
<preview-card>text</preview-card>

Paragraph
<pre
class="x">
code
</pre>

- list item
<pre
class="x">
code
</pre>

| a |
| - |
| b |
<preview-card>text</preview-card>

```
