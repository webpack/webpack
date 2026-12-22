## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,37] exit:data[0,37] enter:data[37,48] exit:data[37,48] exit:chunk-text[0,48] exit:paragraph[0,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,91] enter:chunk-text[50,90] enter:data[50,90] exit:data[50,90] exit:chunk-text[50,90] exit:paragraph[50,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:paragraph[92,189] enter:chunk-text[92,188] enter:data[92,169] exit:data[92,169] enter:data[169,188] exit:data[169,188] exit:chunk-text[92,188] exit:paragraph[92,189] end=189
```

## parses: tree

```
Root[0,189]
  children[0]: Paragraph[0,49]
    children: Text[0,48] value="This is some text. It has a citation.[^citation]"
  children[1]: Paragraph[50,91]
    children: Text[50,90] value="[^another-citation]: My second citation."
  children[2]: Paragraph[92,189]
    children: Text[92,188] value="[^citation]: This is a long winded parapgraph that also has another citation.[^another-citation]"
```

## prints {"mode":"beautify"}: code

```
This is some text. It has a citation.[^citation]

[^another-citation]: My second citation.

[^citation]: This is a long winded parapgraph that also has another citation.[^another-citation]
```

## prints {"mode":"copy"}: code

```
This is some text. It has a citation.[^citation]

[^another-citation]: My second citation.

[^citation]: This is a long winded parapgraph that also has another citation.[^another-citation]

```
