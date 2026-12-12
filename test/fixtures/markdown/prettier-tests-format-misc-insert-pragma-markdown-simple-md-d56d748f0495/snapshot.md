## tokenizes: tokens

```
enter:atx-heading[0,14] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,13] enter:chunk-text[2,13] enter:data[2,13] exit:data[2,13] exit:chunk-text[2,13] exit:atx-heading-text[2,13] exit:atx-heading[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,67] enter:chunk-text[15,66] enter:data[15,66] exit:data[15,66] exit:chunk-text[15,66] exit:paragraph[15,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Heading[0,14] value=1
    children: Text[2,13] value="hello world"
  children[1]: Paragraph[15,67]
    children: Text[15,66] value="some content some content some content some content"
```

## prints {"mode":"beautify"}: code

```
# hello world

some content some content some content some content
```

## prints {"mode":"copy"}: code

```
# hello world

some content some content some content some content

```
