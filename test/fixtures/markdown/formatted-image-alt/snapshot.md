## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:label-image[0,26] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-link[1,21] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-text[2,20] enter:chunk-text[2,20] enter:emphasis[2,8] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[2,8] enter:data[8,9] exit:data[8,9] enter:code-text[9,15] enter:code-text-sequence[9,10] exit:code-text-sequence[9,10] enter:code-text-data[10,14] exit:code-text-data[10,14] enter:code-text-sequence[14,15] exit:code-text-sequence[14,15] exit:code-text[9,15] enter:data[15,20] exit:data[15,20] exit:chunk-text[2,20] exit:label-text[2,20] enter:label-marker[20,21] exit:label-marker[20,21] exit:label-link[1,21] enter:resource[21,26] enter:resource-destination[22,25] exit:resource-destination[22,25] exit:resource[21,26] exit:label-image[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: Paragraph[0,27]
    children: Image[0,26] url[22,25]
      children[0]: Emphasis[2,8]
        children: Text[3,7] value="bold"
      children[1]: Text[8,9] value=" "
      children[2]: InlineCode[9,15] value="code"
      children[3]: Text[15,20] value=" text"
```

## prints {"mode":"minify"}: code

```
![*bold* `code` text](url)
```

## prints {"mode":"beautify"}: code

```
![*bold* `code` text](url)
```
