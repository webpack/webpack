## tokenizes: tokens

```
enter:paragraph[0,197] enter:chunk-text[0,196] enter:data[0,177] exit:data[0,177] enter:code-text[177,180] enter:code-text-sequence[177,178] exit:code-text-sequence[177,178] enter:code-text-data[178,179] exit:code-text-data[178,179] enter:code-text-sequence[179,180] exit:code-text-sequence[179,180] exit:code-text[177,180] enter:data[180,181] exit:data[180,181] enter:data[181,196] exit:data[181,196] exit:chunk-text[0,196] exit:paragraph[0,197] enter:line-ending-blank[197,198] exit:line-ending-blank[197,198] enter:paragraph[198,354] enter:chunk-text[198,353] enter:data[198,299] exit:data[198,299] enter:code-text[299,302] enter:code-text-sequence[299,300] exit:code-text-sequence[299,300] enter:code-text-data[300,301] exit:code-text-data[300,301] enter:code-text-sequence[301,302] exit:code-text-sequence[301,302] exit:code-text[299,302] enter:data[302,304] exit:data[302,304] enter:data[304,353] exit:data[304,353] exit:chunk-text[198,353] exit:paragraph[198,354] enter:line-ending-blank[354,355] exit:line-ending-blank[354,355] enter:paragraph[355,420] enter:chunk-text[355,419] enter:data[355,419] exit:data[355,419] exit:chunk-text[355,419] exit:paragraph[355,420] enter:line-ending-blank[420,421] exit:line-ending-blank[420,421] enter:paragraph[421,461] enter:chunk-text[421,460] enter:data[421,460] exit:data[421,460] exit:chunk-text[421,460] exit:paragraph[421,461] end=461
```

## parses: tree

```
Root[0,461]
  children[0]: Paragraph[0,197]
    children[0]: Text[0,177] value="This is some text. Sometimes the autolinker splits up text into multiple nodes, hoping it will find a hyperlink, so this text has a footnote whose reference label begins with a "
    children[1]: InlineCode[177,180] value="w"
    children[2]: Text[180,196] value=".[^widely-cited]"
  children[1]: Paragraph[198,354]
    children[0]: Text[198,299] value="It has another footnote that contains many different characters (the autolinker was also breaking on "
    children[1]: InlineCode[299,302] value="_"
    children[2]: Text[302,353] value=").[^sphinx-of-black-quartz_judge-my-vow-0123456789]"
  children[2]: Paragraph[355,420]
    children: Text[355,419] value="[^sphinx-of-black-quartz_judge-my-vow-0123456789]: so does this."
  children[3]: Paragraph[421,461]
    children: Text[421,460] value="[^widely-cited]: this renders properly."
```

## prints {"mode":"beautify"}: code

```
This is some text. Sometimes the autolinker splits up text into multiple nodes, hoping it will find a hyperlink, so this text has a footnote whose reference label begins with a `w`.[^widely-cited]

It has another footnote that contains many different characters (the autolinker was also breaking on `_`).[^sphinx-of-black-quartz_judge-my-vow-0123456789]

[^sphinx-of-black-quartz_judge-my-vow-0123456789]: so does this.

[^widely-cited]: this renders properly.
```

## prints {"mode":"copy"}: code

```
This is some text. Sometimes the autolinker splits up text into multiple nodes, hoping it will find a hyperlink, so this text has a footnote whose reference label begins with a `w`.[^widely-cited]

It has another footnote that contains many different characters (the autolinker was also breaking on `_`).[^sphinx-of-black-quartz_judge-my-vow-0123456789]

[^sphinx-of-black-quartz_judge-my-vow-0123456789]: so does this.

[^widely-cited]: this renders properly.

```
