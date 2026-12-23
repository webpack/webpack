## tokenizes: tokens

```
enter:paragraph[0,41] enter:chunk-text[0,40] enter:character-escape[0,2] exit:character-escape[0,2] enter:link[2,38] enter:label-link[2,13] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,12] enter:chunk-text[3,12] enter:data[3,12] exit:data[3,12] exit:chunk-text[3,12] exit:label-text[3,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[2,13] enter:resource[13,38] enter:resource-destination[14,37] exit:resource-destination[14,37] exit:resource[13,38] exit:link[2,38] enter:character-escape[38,40] exit:character-escape[38,40] exit:chunk-text[0,40] exit:paragraph[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children: Paragraph[0,41]
    children[0]: Text[0,2] value="["
    children[1]: Link[2,38] url[14,37]
      children: Text[3,12] value="link text"
    children[2]: Text[38,40] value="]"
```

## prints {"mode":"beautify"}: code

```
\[[link text](https://www.google.com/)\]
```

## prints {"mode":"copy"}: code

```
\[[link text](https://www.google.com/)\]

```
