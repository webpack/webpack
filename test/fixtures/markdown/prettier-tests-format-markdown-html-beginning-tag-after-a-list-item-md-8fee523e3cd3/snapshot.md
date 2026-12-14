## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,14] enter:data[2,14] exit:data[2,14] exit:chunk-text[2,14] exit:list-item[0,15] exit:list-unordered[0,15] enter:html-flow[15,55] exit:html-flow[15,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:list-unordered[56,71] enter:list-item[56,71] enter:list-item-prefix[56,57] enter:list-item-marker[56,57] exit:list-item-marker[56,57] exit:list-item-prefix[56,57] enter:chunk-text[58,70] enter:data[58,70] exit:data[58,70] exit:chunk-text[58,70] exit:list-item[56,71] exit:list-unordered[56,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:html-flow[72,88] exit:html-flow[72,88] enter:line-ending-blank[88,89] exit:line-ending-blank[88,89] enter:list-unordered[89,104] enter:list-item[89,104] enter:list-item-prefix[89,90] enter:list-item-marker[89,90] exit:list-item-marker[89,90] exit:list-item-prefix[89,90] enter:chunk-text[91,103] enter:data[91,103] exit:data[91,103] exit:chunk-text[91,103] exit:list-item[89,104] exit:list-unordered[89,104] enter:html-flow[104,117] exit:html-flow[104,117] enter:line-ending-blank[117,118] exit:line-ending-blank[117,118] enter:html-flow[118,177] exit:html-flow[118,177] enter:line-ending-blank[177,178] exit:line-ending-blank[177,178] enter:list-unordered[178,248] enter:list-item[178,248] enter:list-item-prefix[178,179] enter:list-item-marker[178,179] exit:list-item-marker[178,179] exit:list-item-prefix[178,179] enter:chunk-text[180,215] enter:data[180,215] exit:data[180,215] exit:chunk-text[180,215] enter:chunk-text[218,247] enter:data[218,247] exit:data[218,247] exit:chunk-text[218,247] exit:list-item[178,248] exit:list-unordered[178,248] end=248
```

## parses: tree

```
Root[0,248]
  children[0]: List[0,15]
    children: ListItem[0,15]
      children: Paragraph[2,15]
        children: Text[2,14] value="A list item."
  children[1]: Html[15,55] value="<details><summary>Summary</summary>\n<p>\n"
  children[2]: List[56,71]
    children: ListItem[56,71]
      children: Paragraph[58,71]
        children: Text[58,70] value="A list item."
  children[3]: Html[72,88] value="</p>\n</details>\n"
  children[4]: List[89,104]
    children: ListItem[89,104]
      children: Paragraph[91,104]
        children: Text[91,103] value="A list item."
  children[5]: Html[104,117] value="<blockquote>\n"
  children[6]: Html[118,177] value="<p>quoted sentence1<br>\nquoted sentence2</p>\n</blockquote>\n"
  children[7]: List[178,248]
    children: ListItem[178,248]
      children[0]: Paragraph[180,216]
        children: Text[180,215] value="indented html is formatted as it is"
      children[1]: Html[218,248] value="<blockquote>asdf</blockquote>\n"
```

## prints {"mode":"beautify"}: code

```
- A list item.

<details><summary>Summary</summary>
<p>

- A list item.

</p>
</details>

- A list item.

<blockquote>

<p>quoted sentence1<br>
quoted sentence2</p>
</blockquote>

- indented html is formatted as it is
  <blockquote>asdf</blockquote>

```

## prints {"mode":"copy"}: code

```
- A list item.
<details><summary>Summary</summary>
<p>

- A list item.

</p>
</details>

- A list item.
<blockquote>

<p>quoted sentence1<br>
quoted sentence2</p>
</blockquote>

- indented html is formatted as it is
  <blockquote>asdf</blockquote>

```
