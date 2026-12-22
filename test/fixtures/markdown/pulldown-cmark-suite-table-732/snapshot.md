## tokenizes: tokens

```
enter:paragraph[0,145] enter:chunk-text[0,144] enter:data[0,2] exit:data[0,2] enter:link[2,45] enter:label-link[2,7] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,6] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] exit:label-text[3,6] enter:label-marker[6,7] exit:label-marker[6,7] exit:label-link[2,7] enter:resource[7,45] enter:resource-destination[8,27] exit:resource-destination[8,27] enter:resource-title[29,43] exit:resource-title[29,43] exit:resource[7,45] exit:link[2,45] enter:data[45,98] exit:data[45,98] enter:link[98,142] enter:label-link[98,103] enter:label-marker[98,99] exit:label-marker[98,99] enter:label-text[99,102] enter:chunk-text[99,102] enter:data[99,102] exit:data[99,102] exit:chunk-text[99,102] exit:label-text[99,102] enter:label-marker[102,103] exit:label-marker[102,103] exit:label-link[98,103] enter:resource[103,142] enter:resource-destination[104,123] exit:resource-destination[104,123] enter:resource-title[125,140] exit:resource-title[125,140] exit:resource[103,142] exit:link[98,142] enter:data[142,144] exit:data[142,144] exit:chunk-text[0,144] exit:paragraph[0,145] end=145
```

## parses: tree

```
Root[0,145]
  children: Paragraph[0,145]
    children[0]: Text[0,2] value="| "
    children[1]: Link[2,45] url[8,27] title[29,43]
      children: Text[3,6] value="Moo"
    children[2]: Text[45,47] value=" |"
    children[3]: Text[47,48] value="\n"
    children[4]: Text[48,95] value="|---------------------------------------------|"
    children[5]: Text[95,96] value="\n"
    children[6]: Text[96,98] value="| "
    children[7]: Link[98,142] url[104,123] title[125,140]
      children: Text[99,102] value="Moo"
    children[8]: Text[142,144] value=" |"
```

## prints {"mode":"beautify"}: code

```
| [Moo](https://example.org "Example\\|Link") |
|---------------------------------------------|
| [Moo](https://example.org "Example\\|Link") |
```

## prints {"mode":"copy"}: code

```
| [Moo](https://example.org "Example\\|Link") |
|---------------------------------------------|
| [Moo](https://example.org "Example\\\|Link") |

```
