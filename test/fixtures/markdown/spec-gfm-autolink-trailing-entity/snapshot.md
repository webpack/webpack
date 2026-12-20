## tokenizes: tokens

```
enter:paragraph[0,41] enter:chunk-text[0,40] enter:data[0,40] exit:data[0,40] exit:chunk-text[0,40] exit:paragraph[0,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,81] enter:chunk-text[42,80] enter:data[42,80] exit:data[42,80] exit:chunk-text[42,80] exit:paragraph[42,81] end=81
```

## parses: tree

```
Root[0,81]
  children[0]: Paragraph[0,41]
    children: Text[0,40] value="www.google.com/search?q=commonmark&hl=en"
  children[1]: Paragraph[42,81]
    children: Text[42,80] value="www.google.com/search?q=commonmark&hl;"
```

## prints {"mode":"beautify"}: code

```
www.google.com/search?q=commonmark&hl=en

www.google.com/search?q=commonmark&hl;
```

## prints {"mode":"copy"}: code

```
www.google.com/search?q=commonmark&hl=en

www.google.com/search?q=commonmark&hl;

```
