## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:link[0,26] enter:label-link[0,2] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,1] exit:label-text[1,1] enter:label-marker[1,2] exit:label-marker[1,2] exit:label-link[0,2] enter:resource[2,26] enter:resource-destination[4,10] exit:resource-destination[4,10] enter:resource-title[13,24] exit:resource-title[13,24] exit:resource[2,26] exit:link[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,58] enter:chunk-text[28,57] enter:link[28,57] enter:label-link[28,30] enter:label-marker[28,29] exit:label-marker[28,29] enter:label-text[29,29] exit:label-text[29,29] enter:label-marker[29,30] exit:label-marker[29,30] exit:label-link[28,30] enter:resource[30,57] enter:resource-destination[32,39] exit:resource-destination[32,39] enter:resource-title[42,55] exit:resource-title[42,55] exit:resource[30,57] exit:link[28,57] exit:chunk-text[28,57] exit:paragraph[28,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,93] enter:chunk-text[59,92] enter:link[59,92] enter:label-link[59,61] enter:label-marker[59,60] exit:label-marker[59,60] enter:label-text[60,60] exit:label-text[60,60] enter:label-marker[60,61] exit:label-marker[60,61] exit:label-link[59,61] enter:resource[61,92] enter:resource-destination[63,71] exit:resource-destination[63,71] enter:resource-title[74,90] exit:resource-title[74,90] exit:resource[61,92] exit:link[59,92] exit:chunk-text[59,92] exit:paragraph[59,93] end=93
```

## parses: tree

```
Root[0,93]
  children[0]: Paragraph[0,27]
    children: Link[0,26] url[4,10] title[13,24]
  children[1]: Paragraph[28,58]
    children: Link[28,57] url[32,39] title[42,55]
  children[2]: Paragraph[59,93]
    children: Link[59,92] url[63,71] title[74,90]
```

## prints {"mode":"beautify"}: code

```
[](" "&amp;ö")

[](&amp;quot; "&amp;amp;&amp;ouml;")

[](\\" "\\\"\\ö")
```

## prints {"mode":"copy"}: code

```
[](<&quot;> "&amp;&ouml;")

[](<\&quot;> "\&amp;\&ouml;")

[](<\\&quot;> "\\&quot;\\&ouml;")

```
