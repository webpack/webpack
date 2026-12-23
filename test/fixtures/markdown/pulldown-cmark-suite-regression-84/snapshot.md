## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,5] exit:data[0,5] enter:data[5,10] exit:data[5,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:html-flow[12,25] exit:html-flow[12,25] enter:paragraph[25,34] enter:chunk-text[25,33] enter:data[25,33] exit:data[25,33] exit:chunk-text[25,33] exit:paragraph[25,34] end=34
```

## parses: tree

```
Root[0,34]
  children[0]: Paragraph[0,11]
    children: LinkReference[0,10] name="bar" value="bar"
      children: Text[1,4] value="foo"
  children[1]: Html[12,25] value="<!-- foo -->\n"
  children[2]: Definition[25,34] name="bar" value="bar" url[32,33]
```

## prints {"mode":"beautify"}: code

```
[foo][bar]

<!-- foo -->

[bar]: a

```

## prints {"mode":"copy"}: code

```
[foo][bar]

<!-- foo -->
[bar]: a

```
