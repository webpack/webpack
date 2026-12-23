## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,38] exit:data[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,48] enter:chunk-text[40,47] enter:data[40,47] exit:data[40,47] exit:chunk-text[40,47] exit:paragraph[40,48] end=48
```

## parses: tree

```
Root[0,48]
  children[0]: Definition[0,39] name="first" value="first" url[9,28] title[30,37]
  children[1]: Paragraph[40,48]
    children: LinkReference[40,47] name="first" value="first"
      children: Text[41,46] value="first"
```

## prints {"mode":"beautify"}: code

```
[first]: https://example.com "&#10;-&#10;"

[first]
```

## prints {"mode":"copy"}: code

```
[first]: https://example.com
"
    -
"

[first]

```
