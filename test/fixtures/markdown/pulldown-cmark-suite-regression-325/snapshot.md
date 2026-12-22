## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:link[0,32] enter:label-link[0,27] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,26] enter:chunk-text[1,26] enter:autolink[1,13] enter:autolink-protocol[2,12] exit:autolink-protocol[2,12] exit:autolink[1,13] enter:data[13,14] exit:data[13,14] enter:autolink[14,26] enter:autolink-protocol[15,25] exit:autolink-protocol[15,25] exit:autolink[14,26] exit:chunk-text[1,26] exit:label-text[1,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[0,27] enter:resource[27,32] enter:resource-destination[28,31] exit:resource-destination[28,31] exit:resource[27,32] exit:link[0,32] exit:chunk-text[0,32] exit:paragraph[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: Paragraph[0,33]
    children: Link[0,32] url[28,31]
      children[0]: Link[1,13] autolink url[2,12]
        children: Text[2,12] value="http://one"
      children[1]: Text[13,14] value=" "
      children[2]: Link[14,26] autolink url[15,25]
        children: Text[15,25] value="http://two"
```

## prints {"mode":"beautify"}: code

```
[<http://one> <http://two>](url)
```

## prints {"mode":"copy"}: code

```
[<http://one> <http://two>](url)

```
