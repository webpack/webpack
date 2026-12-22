## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:data[0,7] exit:data[0,7] enter:html-text[7,12] exit:html-text[7,12] enter:data[12,13] exit:data[12,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,30] enter:chunk-text[15,29] enter:link[15,29] enter:label-link[15,17] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-text[16,16] exit:label-text[16,16] enter:label-marker[16,17] exit:label-marker[16,17] exit:label-link[15,17] enter:resource[17,29] enter:resource-destination[19,27] exit:resource-destination[19,27] exit:resource[17,29] exit:link[15,29] exit:chunk-text[15,29] exit:paragraph[15,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,7] value="[](<foo"
    children[1]: Html[7,12] value="<bar>"
    children[2]: Text[12,13] value=")"
  children[1]: Paragraph[15,30]
    children: Link[15,29] url[19,27]
```

## prints {"mode":"beautify"}: code

```
[](<foo<bar>)

[](foo\<bar)

```

## prints {"mode":"copy"}: code

```
[](<foo<bar>)

[](<foo\<bar>)

```
