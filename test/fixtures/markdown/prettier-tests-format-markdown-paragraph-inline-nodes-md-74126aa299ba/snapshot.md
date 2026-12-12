## tokenizes: tokens

```
enter:paragraph[0,188] enter:chunk-text[0,187] enter:data[0,31] exit:data[0,31] enter:link[31,53] enter:label-link[31,34] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,33] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] exit:label-text[32,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[31,34] enter:resource[34,53] enter:resource-destination[35,52] exit:resource-destination[35,52] exit:resource[34,53] exit:link[31,53] enter:data[53,132] exit:data[53,132] enter:link[132,186] enter:label-link[132,143] enter:label-marker[132,133] exit:label-marker[132,133] enter:label-text[133,142] enter:chunk-text[133,142] enter:data[133,142] exit:data[133,142] exit:chunk-text[133,142] exit:label-text[133,142] enter:label-marker[142,143] exit:label-marker[142,143] exit:label-link[132,143] enter:resource[143,186] enter:resource-destination[144,185] exit:resource-destination[144,185] exit:resource[143,186] exit:link[132,186] enter:data[186,187] exit:data[186,187] exit:chunk-text[0,187] exit:paragraph[0,188] end=188
```

## parses: tree

```
Root[0,188]
  children: Paragraph[0,188]
    children[0]: Text[0,31] value="It removes all original styling"
    children[1]: Link[31,53] url[35,52]
      children: Text[32,33] value="*"
    children[2]: Text[53,132] value=" and ensures that all outputted code conforms to a consistent style. (See this "
    children[3]: Link[132,186] url[144,185]
      children: Text[133,142] value="blog post"
    children[4]: Text[186,187] value=")"
```

## prints {"mode":"beautify"}: code

```
It removes all original styling[*](#styling-footnote) and ensures that all outputted code conforms to a consistent style. (See this [blog post](http://jlongster.com/A-Prettier-Formatter))
```

## prints {"mode":"copy"}: code

```
It removes all original styling[*](#styling-footnote) and ensures that all outputted code conforms to a consistent style. (See this [blog post](http://jlongster.com/A-Prettier-Formatter))

```
