## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:data[0,4] exit:data[0,4] enter:autolink[4,25] enter:autolink-protocol[5,24] exit:autolink-protocol[5,24] exit:autolink[4,25] enter:data[25,30] exit:data[25,30] enter:autolink[30,48] enter:autolink-email[31,47] exit:autolink-email[31,47] exit:autolink[30,48] enter:data[48,49] exit:data[48,49] exit:chunk-text[0,49] exit:paragraph[0,50] end=50
```

## parses: tree

```
Root[0,50]
  children: Paragraph[0,50]
    children[0]: Text[0,4] value="See "
    children[1]: Link[4,25] autolink url[5,24]
      children: Text[5,24] value="https://example.com"
    children[2]: Text[25,30] value=" and "
    children[3]: Link[30,48] autolink email url[31,47]
      children: Text[31,47] value="user@example.com"
    children[4]: Text[48,49] value="."
```

## prints {"mode":"minify"}: code

```
See <https://example.com> and <user@example.com>.
```

## prints {"mode":"beautify"}: code

```
See <https://example.com> and <user@example.com>.
```
