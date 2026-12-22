## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,17] exit:data[0,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,38] enter:chunk-text[19,37] enter:link[19,37] enter:label-link[19,25] enter:label-marker[19,20] exit:label-marker[19,20] enter:label-text[20,24] enter:chunk-text[20,24] enter:data[20,24] exit:data[20,24] exit:chunk-text[20,24] exit:label-text[20,24] enter:label-marker[24,25] exit:label-marker[24,25] exit:label-link[19,25] enter:resource[25,37] enter:resource-destination[26,36] exit:resource-destination[26,36] exit:resource[25,37] exit:link[19,37] exit:chunk-text[19,37] exit:paragraph[19,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,58] enter:chunk-text[39,57] enter:link[39,57] enter:label-link[39,45] enter:label-marker[39,40] exit:label-marker[39,40] enter:label-text[40,44] enter:chunk-text[40,44] enter:data[40,44] exit:data[40,44] exit:chunk-text[40,44] exit:label-text[40,44] enter:label-marker[44,45] exit:label-marker[44,45] exit:label-link[39,45] enter:resource[45,57] enter:resource-destination[46,56] exit:resource-destination[46,56] exit:resource[45,57] exit:link[39,57] exit:chunk-text[39,57] exit:paragraph[39,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,79] enter:chunk-text[59,78] enter:data[59,73] exit:data[59,73] enter:character-escape[73,75] exit:character-escape[73,75] enter:data[75,78] exit:data[75,78] exit:chunk-text[59,78] exit:paragraph[59,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,96] enter:chunk-text[80,95] enter:data[80,95] exit:data[80,95] exit:chunk-text[80,95] exit:paragraph[80,96] end=96
```

## parses: tree

```
Root[0,96]
  children[0]: Paragraph[0,18]
    children: Text[0,17] value="[link](foo(bar())"
  children[1]: Paragraph[19,38]
    children: Link[19,37] url[26,36]
      children: Text[20,24] value="link"
  children[2]: Paragraph[39,58]
    children: Link[39,57] url[46,56]
      children: Text[40,44] value="link"
  children[3]: Paragraph[59,79]
    children[0]: Text[59,73] value="[link](foo(bar"
    children[1]: Text[73,75] value="\\"
    children[2]: Text[75,78] value="())"
  children[4]: Paragraph[80,96]
    children: Text[80,95] value="[link](foo(bar)"
```

## prints {"mode":"beautify"}: code

```
[link](foo(bar())

[link](<foo(bar()>)

[link](<foo(bar()>)

[link](foo(bar\\())

[link](foo(bar)
```

## prints {"mode":"copy"}: code

```
[link](foo(bar())

[link](foo\(bar())

[link](foo(bar\())

[link](foo(bar\\())

[link](foo(bar)

```
