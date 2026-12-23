## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:autolink[0,29] enter:autolink-protocol[1,28] exit:autolink-protocol[1,28] exit:autolink[0,29] enter:data[29,30] exit:data[29,30] enter:autolink[30,51] enter:autolink-protocol[31,50] exit:autolink-protocol[31,50] exit:autolink[30,51] exit:chunk-text[0,51] exit:paragraph[0,52] end=52
```

## parses: tree

```
Root[0,52]
  children: Paragraph[0,52]
    children[0]: Link[0,29] autolink url[1,28]
      children: Text[1,28] value="mailto:john.doe@example.com"
    children[1]: Text[29,30] value="\n"
    children[2]: Link[30,51] autolink url[31,50]
      children: Text[31,50] value="https://example.com"
```

## prints {"mode":"beautify"}: code

```
<mailto:john.doe@example.com>
<https://example.com>
```

## prints {"mode":"copy"}: code

```
<mailto:john.doe@example.com>
<https://example.com>

```
