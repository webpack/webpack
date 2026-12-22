## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,9] exit:data[0,9] enter:data[9,16] exit:data[9,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,35] enter:chunk-text[18,34] enter:data[18,27] exit:data[18,27] enter:data[27,34] exit:data[27,34] exit:chunk-text[18,34] exit:paragraph[18,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,53] enter:chunk-text[36,52] enter:data[36,45] exit:data[36,45] enter:data[45,52] exit:data[45,52] exit:chunk-text[36,52] exit:paragraph[36,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,77] enter:chunk-text[54,76] enter:data[54,76] exit:data[54,76] exit:chunk-text[54,76] exit:paragraph[54,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="something[^fn:1]"
  children[1]: Paragraph[18,35]
    children: Text[18,34] value="something[^fn:1]"
  children[2]: Paragraph[36,53]
    children: Text[36,52] value="something[^fn:1]"
  children[3]: Paragraph[54,77]
    children: Text[54,76] value="[^fn:1]: footnote text"
```

## prints {"mode":"beautify"}: code

```
something[^fn:1]

something[^fn:1]

something[^fn:1]

[^fn:1]: footnote text
```

## prints {"mode":"copy"}: code

```
something[^fn:1]

something[^fn:1]

something[^fn:1]

[^fn:1]: footnote text

```
