## tokenizes: tokens

```
enter:paragraph[0,104] enter:chunk-text[0,103] enter:data[0,70] exit:data[0,70] enter:data[70,71] exit:data[70,71] enter:data[71,73] exit:data[71,73] enter:link[73,101] enter:label-link[73,76] enter:label-marker[73,74] exit:label-marker[73,74] enter:label-text[74,75] enter:chunk-text[74,75] enter:data[74,75] exit:data[74,75] exit:chunk-text[74,75] exit:label-text[74,75] enter:label-marker[75,76] exit:label-marker[75,76] exit:label-link[73,76] enter:resource[76,101] enter:resource-destination[77,100] exit:resource-destination[77,100] exit:resource[76,101] exit:link[73,101] enter:data[101,103] exit:data[101,103] exit:chunk-text[0,103] exit:paragraph[0,104] end=104
```

## parses: tree

```
Root[0,104]
  children: Paragraph[0,104]
    children[0]: Text[0,73] value="Here's some text to ensure that the link and wiki link break the line [[a"
    children[1]: Link[73,101] url[77,100]
      children: Text[74,75] value="b"
    children[2]: Text[101,103] value="]]"
```

## prints {"mode":"beautify"}: code

```
Here's some text to ensure that the link and wiki link break the line [[a[b](http://www.example.com/)]]
```

## prints {"mode":"copy"}: code

```
Here's some text to ensure that the link and wiki link break the line [[a[b](http://www.example.com/)]]

```
