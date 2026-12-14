## tokenizes: tokens

```
enter:html-flow[0,21] exit:html-flow[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,56] enter:chunk-text[22,55] enter:data[22,55] exit:data[22,55] exit:chunk-text[22,55] exit:paragraph[22,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Html[0,21] value="<!-- @noprettier -->\n"
  children[1]: Paragraph[22,56]
    children: Text[22,55] value="I     won't       format       !!"
```

## prints {"mode":"beautify"}: code

```
<!-- @noprettier -->

I     won't       format       !!

```

## prints {"mode":"copy"}: code

```
<!-- @noprettier -->

I     won't       format       !!


```
