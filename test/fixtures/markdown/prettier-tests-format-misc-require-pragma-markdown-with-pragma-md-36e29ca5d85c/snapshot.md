## tokenizes: tokens

```
enter:html-flow[0,19] exit:html-flow[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,65] enter:chunk-text[20,64] enter:data[20,64] exit:data[20,64] exit:chunk-text[20,64] exit:paragraph[20,65] end=65
```

## parses: tree

```
Root[0,65]
  children[0]: Html[0,19] value="<!-- @prettier -->\n"
  children[1]: Paragraph[20,65]
    children: Text[20,64] value="I     should      be      formatted       !!"
```

## prints {"mode":"beautify"}: code

```
<!-- @prettier -->

I     should      be      formatted       !!
```

## prints {"mode":"copy"}: code

```
<!-- @prettier -->

I     should      be      formatted       !!

```
