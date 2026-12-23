## tokenizes: tokens

```
enter:html-flow[0,25] exit:html-flow[0,25] enter:paragraph[25,121] enter:chunk-text[25,120] enter:data[25,120] exit:data[25,120] exit:chunk-text[25,120] exit:paragraph[25,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: Html[0,25] value="<!-- prettier-ignore -->\n"
  children[1]: Paragraph[25,121]
    children: Text[25,120] value="This is a long long long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
<!-- prettier-ignore -->

This is a long long long long long long long long long long long long long long long paragraph.

```

## prints {"mode":"copy"}: code

```
<!-- prettier-ignore -->
This is a long long long long long long long long long long long long long long long paragraph.

```
