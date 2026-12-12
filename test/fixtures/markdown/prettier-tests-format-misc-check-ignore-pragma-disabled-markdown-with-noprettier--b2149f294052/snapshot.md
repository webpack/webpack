## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,67] enter:chunk-text[22,66] enter:data[22,66] exit:data[22,66] exit:chunk-text[22,66] exit:paragraph[22,67] end=67
```

## parses: tree

```
Root[0,67]
  children[0]: Html[0,21] value="<!-- @noprettier -->\n"
  children[1]: Paragraph[22,67]
    children: Text[22,66] value="I     should      be      formatted       !!"
```

## prints {"mode":"beautify"}: code

```
<!-- @noprettier -->

I     should      be      formatted       !!
```

## prints {"mode":"copy"}: code

```
<!-- @noprettier -->

I     should      be      formatted       !!

```
