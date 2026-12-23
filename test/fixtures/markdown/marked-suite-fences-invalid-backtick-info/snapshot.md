## tokenizes: tokens

```
enter:setext-heading[0,10] enter:chunk-text[0,5] enter:data[0,3] exit:data[0,3] enter:data[3,4] exit:data[3,4] enter:data[4,5] exit:data[4,5] exit:chunk-text[0,5] enter:setext-heading-line[6,10] exit:setext-heading-line[6,10] exit:setext-heading[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:setext-heading[11,26] enter:chunk-text[11,21] enter:data[11,15] exit:data[11,15] enter:data[15,18] exit:data[15,18] enter:data[18,19] exit:data[18,19] enter:data[19,20] exit:data[19,20] enter:data[20,21] exit:data[20,21] exit:chunk-text[11,21] enter:setext-heading-line[22,26] exit:setext-heading-line[22,26] exit:setext-heading[11,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:list-unordered[27,39] enter:list-item[27,39] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] enter:chunk-text[33,38] enter:data[33,36] exit:data[33,36] enter:data[36,37] exit:data[36,37] enter:data[37,38] exit:data[37,38] exit:chunk-text[33,38] exit:list-item[27,39] exit:list-unordered[27,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,50] enter:chunk-text[40,49] enter:data[40,49] exit:data[40,49] exit:chunk-text[40,49] exit:paragraph[40,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:list-unordered[51,71] enter:list-item[51,71] enter:list-item-prefix[51,52] enter:list-item-marker[51,52] exit:list-item-marker[51,52] exit:list-item-prefix[51,52] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] enter:chunk-text[59,64] enter:data[59,62] exit:data[59,62] enter:data[62,63] exit:data[62,63] enter:data[63,64] exit:data[63,64] exit:chunk-text[59,64] enter:chunk-text[67,70] enter:data[67,70] exit:data[67,70] exit:chunk-text[67,70] exit:list-item[51,71] exit:list-unordered[51,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,82] enter:chunk-text[72,81] enter:data[72,81] exit:data[72,81] exit:chunk-text[72,81] exit:paragraph[72,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:list-unordered[83,99] enter:list-item[83,99] enter:list-item-prefix[83,84] enter:list-item-marker[83,84] exit:list-item-marker[83,84] exit:list-item-prefix[83,84] enter:chunk-text[85,88] enter:data[85,88] exit:data[85,88] exit:chunk-text[85,88] enter:chunk-text[89,94] enter:data[89,92] exit:data[89,92] enter:data[92,93] exit:data[92,93] enter:data[93,94] exit:data[93,94] exit:chunk-text[89,94] enter:chunk-text[95,98] enter:data[95,98] exit:data[95,98] exit:chunk-text[95,98] exit:list-item[83,99] exit:list-unordered[83,99] end=99
```

## parses: tree

````
Root[0,99]
  children[0]: Heading[0,10] value=1 setext
    children[0]: Text[0,3] value="```"
    children[1]: Text[3,4] value=" "
    children[2]: Text[4,5] value="`"
  children[1]: Heading[11,26] value=2 setext
    children[0]: Text[11,14] value="foo"
    children[1]: Text[14,15] value="\n"
    children[2]: Text[15,18] value="```"
    children[3]: Text[18,19] value="a"
    children[4]: Text[19,20] value="`"
    children[5]: Text[20,21] value="b"
  children[2]: List[27,39]
    children: ListItem[27,39]
      children: Paragraph[29,39]
        children[0]: Text[29,32] value="foo"
        children[1]: Text[32,33] value="\n"
        children[2]: Text[33,36] value="```"
        children[3]: Text[36,37] value=" "
        children[4]: Text[37,38] value="`"
  children[3]: Paragraph[40,50]
    children: Text[40,49] value="paragraph"
  children[4]: List[51,71]
    children: ListItem[51,71]
      children: Heading[53,71] value=2 setext
        children[0]: Text[53,56] value="bar"
        children[1]: Text[56,57] value="\n"
        children[2]: Text[59,62] value="```"
        children[3]: Text[62,63] value=" "
        children[4]: Text[63,64] value="`"
  children[5]: Paragraph[72,82]
    children: Text[72,81] value="paragraph"
  children[6]: List[83,99]
    children: ListItem[83,99]
      children: Paragraph[85,99]
        children[0]: Text[85,88] value="baz"
        children[1]: Text[88,89] value="\n"
        children[2]: Text[89,92] value="```"
        children[3]: Text[92,93] value=" "
        children[4]: Text[93,94] value="`"
        children[5]: Text[94,95] value="\n"
        children[6]: Text[95,98] value="qux"
````

## prints {"mode":"beautify"}: code

```
\`\`\` `
===

foo
\`\`\`a`b
---

- foo
  \`\`\` `

paragraph

* bar
  \`\`\` `
  ---

paragraph

+ baz
  \`\`\` `
  qux
```

## prints {"mode":"copy"}: code

````
``` `
===

foo
```a`b
---

- foo
``` `

paragraph

* bar
  ``` `
  ---

paragraph

+ baz
``` `
qux

````
