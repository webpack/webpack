## tokenizes: tokens

```
enter:paragraph[0,70] enter:chunk-text[0,69] enter:link[0,69] enter:label-link[0,48] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,47] enter:chunk-text[1,47] enter:code-text[1,47] enter:code-text-sequence[1,3] exit:code-text-sequence[1,3] enter:code-text-data[3,45] exit:code-text-data[3,45] enter:code-text-sequence[45,47] exit:code-text-sequence[45,47] exit:code-text[1,47] exit:chunk-text[1,47] exit:label-text[1,47] enter:label-marker[47,48] exit:label-marker[47,48] exit:label-link[0,48] enter:resource[48,69] enter:resource-destination[49,68] exit:resource-destination[49,68] exit:resource[48,69] exit:link[0,69] exit:chunk-text[0,69] exit:paragraph[0,70] end=70
```

## parses: tree

```
Root[0,70]
  children: Paragraph[0,70]
    children: Link[0,69] url[49,68]
      children: InlineCode[1,47] value="this is a backtick ` and it breaks stuff"
```

## prints {"mode":"beautify"}: code

```
[``this is a backtick ` and it breaks stuff``](https://example.com)
```

## prints {"mode":"copy"}: code

```
[`` this is a backtick ` and it breaks stuff ``](https://example.com)

```
