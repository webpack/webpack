## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,30] enter:chunk-text[13,30] enter:data[13,19] exit:data[13,19] enter:character-escape[19,21] exit:character-escape[19,21] enter:data[21,25] exit:data[21,25] enter:data[25,30] exit:data[25,30] exit:chunk-text[13,30] exit:paragraph[13,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Definition[0,12] name="ref" value="ref" url[7,11]
  children[1]: Paragraph[13,30]
    children: LinkReference[13,30] name="ref" value="ref"
      children[0]: Text[14,19] value="link "
      children[1]: Text[19,21] value="["
      children[2]: Text[21,24] value="bar"
```

## prints {"mode":"beautify"}: code

```
[ref]: /uri

[link \[bar][ref]
```
