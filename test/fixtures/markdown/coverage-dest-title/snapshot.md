## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:link[0,25] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,25] enter:resource-destination[5,23] exit:resource-destination[5,23] exit:resource[3,25] exit:link[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,49] enter:chunk-text[27,48] enter:data[27,38] exit:data[27,38] enter:character-escape[38,40] exit:character-escape[38,40] enter:data[40,48] exit:data[40,48] exit:chunk-text[27,48] exit:paragraph[27,49] end=49
```

## parses: tree

```
Root[0,49]
  children[0]: Paragraph[0,26]
    children: Link[0,25] url[5,23]
      children: Text[1,2] value="x"
  children[1]: Paragraph[27,49]
    children[0]: Text[27,38] value="[y](/url \"t"
    children[1]: Text[38,40] value="\\"
    children[2]: Text[40,48] value="\"i'tle\")"
```

## prints {"mode":"minify"}: code

```
[x](<https://ex.com/a b>)

[y](/url "t\\"i'tle")
```

## prints {"mode":"beautify"}: code

```
[x](<https://ex.com/a b>)

[y](/url "t\\"i'tle")
```
