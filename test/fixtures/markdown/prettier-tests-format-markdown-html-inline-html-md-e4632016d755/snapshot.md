## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,5] exit:data[0,5] enter:html-text[5,9] exit:html-text[5,9] enter:data[9,13] exit:data[9,13] enter:html-text[13,18] exit:html-text[13,18] enter:data[18,23] exit:data[18,23] exit:chunk-text[0,23] exit:paragraph[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,45] enter:chunk-text[25,44] enter:data[25,31] exit:data[25,31] enter:html-text[31,35] exit:html-text[31,35] enter:data[35,39] exit:data[35,39] enter:html-text[39,44] exit:html-text[39,44] exit:chunk-text[25,44] exit:paragraph[25,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,67] enter:chunk-text[46,66] enter:data[46,53] exit:data[46,53] enter:html-text[53,57] exit:html-text[53,57] enter:data[57,61] exit:data[57,61] enter:html-text[61,66] exit:html-text[61,66] exit:chunk-text[46,66] exit:paragraph[46,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,122] enter:chunk-text[68,121] enter:label-image[68,97] enter:label-marker[68,69] exit:label-marker[68,69] enter:label-link[69,76] enter:label-marker[69,70] exit:label-marker[69,70] enter:label-text[70,75] enter:chunk-text[70,75] enter:data[70,75] exit:data[70,75] exit:chunk-text[70,75] exit:label-text[70,75] enter:label-marker[75,76] exit:label-marker[75,76] exit:label-link[69,76] enter:resource[76,97] enter:resource-destination[77,96] exit:resource-destination[77,96] exit:resource[76,97] exit:label-image[68,97] enter:data[97,98] exit:data[97,98] enter:html-text[98,121] exit:html-text[98,121] exit:chunk-text[68,121] exit:paragraph[68,122] enter:line-ending-blank[122,123] exit:line-ending-blank[122,123] enter:paragraph[123,127] enter:chunk-text[123,126] enter:data[123,126] exit:data[123,126] exit:chunk-text[123,126] exit:paragraph[123,127] enter:html-flow[127,144] exit:html-flow[127,144] enter:line-ending-blank[144,145] exit:line-ending-blank[144,145] enter:paragraph[145,149] enter:chunk-text[145,148] enter:data[145,148] exit:data[145,148] exit:chunk-text[145,148] exit:paragraph[145,149] enter:line-ending-blank[149,150] exit:line-ending-blank[149,150] enter:html-flow[150,167] exit:html-flow[150,167] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:paragraph[168,172] enter:chunk-text[168,171] enter:data[168,171] exit:data[168,171] exit:chunk-text[168,171] exit:paragraph[168,172] enter:html-flow[172,190] exit:html-flow[172,190] end=190
```

## parses: tree

```
Root[0,190]
  children[0]: Paragraph[0,24]
    children[0]: Text[0,4] value="text"
    children[1]: Text[4,5] value="\n"
    children[2]: Html[5,9] value="<em>"
    children[3]: Text[9,13] value="text"
    children[4]: Html[13,18] value="</em>"
    children[5]: Text[18,19] value="\n"
    children[6]: Text[19,23] value="text"
  children[1]: Paragraph[25,45]
    children[0]: Text[25,29] value="text"
    children[1]: Text[29,30] value="\n"
    children[2]: Html[31,35] value="<em>"
    children[3]: Text[35,39] value="text"
    children[4]: Html[39,44] value="</em>"
  children[2]: Paragraph[46,67]
    children[0]: Text[46,50] value="text"
    children[1]: Text[50,51] value="\n"
    children[2]: Html[53,57] value="<em>"
    children[3]: Text[57,61] value="text"
    children[4]: Html[61,66] value="</em>"
  children[3]: Paragraph[68,122]
    children[0]: Image[68,97] url[77,96]
      children: Text[70,75] value="image"
    children[1]: Text[97,98] value="\n"
    children[2]: Html[98,121] value="<img src=\"image.png\" />"
  children[4]: Paragraph[123,127]
    children: Text[123,126] value="Foo"
  children[5]: Html[127,144] value="<div>\nbar\n</div>\n"
  children[6]: Paragraph[145,149]
    children: Text[145,148] value="Foo"
  children[7]: Html[150,167] value="<div>\nbar\n</div>\n"
  children[8]: Paragraph[168,172]
    children: Text[168,171] value="Foo"
  children[9]: Html[172,190] value=" <div>\nbar\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
text
<em>text</em>
text

text
<em>text</em>

text
<em>text</em>

![image](https://example.com)
<img src="image.png" />

Foo

<div>
bar
</div>

Foo

<div>
bar
</div>

Foo

 <div>
bar
</div>

```

## prints {"mode":"copy"}: code

```
text
<em>text</em>
text

text
 <em>text</em>

text
  <em>text</em>

![image](https://example.com)
<img src="image.png" />

Foo
<div>
bar
</div>

Foo

<div>
bar
</div>

Foo
 <div>
bar
</div>

```
