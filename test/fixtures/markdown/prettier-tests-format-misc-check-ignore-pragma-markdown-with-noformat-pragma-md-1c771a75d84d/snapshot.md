## tokenizes: tokens

```
enter:html-flow[0,19] exit:html-flow[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,54] enter:chunk-text[20,53] enter:data[20,53] exit:data[20,53] exit:chunk-text[20,53] exit:paragraph[20,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Html[0,19] value="<!-- @noformat -->\n"
  children[1]: Paragraph[20,54]
    children: Text[20,53] value="I     won't       format       !!"
```

## prints {"mode":"beautify"}: code

```
<!-- @noformat -->

I     won't       format       !!

```

## prints {"mode":"copy"}: code

```
<!-- @noformat -->

I     won't       format       !!


```
