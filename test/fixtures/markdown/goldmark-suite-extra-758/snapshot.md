## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:html-text[0,30] exit:html-text[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Paragraph[0,31]
    children: Html[0,30] value="<img src=./.assets/logo.svg\n/>"
```

## prints {"mode":"beautify"}: code

```
<img src=./.assets/logo.svg
/>

```
