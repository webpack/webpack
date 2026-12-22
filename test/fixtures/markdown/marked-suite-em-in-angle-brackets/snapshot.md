## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:data[0,9] exit:data[0,9] enter:emphasis[9,15] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[9,15] enter:data[15,32] exit:data[15,32] exit:chunk-text[0,32] exit:paragraph[0,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,61] enter:chunk-text[34,60] enter:data[34,40] exit:data[34,40] enter:emphasis[40,45] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,44] enter:data[41,44] exit:data[41,44] exit:chunk-text[41,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[40,45] enter:data[45,51] exit:data[45,51] enter:strong[51,58] enter:attention-sequence[51,53] exit:attention-sequence[51,53] enter:chunk-text[53,56] enter:data[53,56] exit:data[53,56] exit:chunk-text[53,56] enter:attention-sequence[56,58] exit:attention-sequence[56,58] exit:strong[51,58] enter:data[58,60] exit:data[58,60] exit:chunk-text[34,60] exit:paragraph[34,61] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:paragraph[62,78] enter:chunk-text[62,77] enter:emphasis[62,72] enter:attention-sequence[62,63] exit:attention-sequence[62,63] enter:chunk-text[63,71] enter:data[63,71] exit:data[63,71] exit:chunk-text[63,71] enter:attention-sequence[71,72] exit:attention-sequence[71,72] exit:emphasis[62,72] enter:data[72,77] exit:data[72,77] exit:chunk-text[62,77] exit:paragraph[62,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,93] enter:chunk-text[79,92] enter:emphasis[79,92] enter:attention-sequence[79,80] exit:attention-sequence[79,80] enter:chunk-text[80,91] enter:data[80,82] exit:data[80,82] enter:html-text[82,91] exit:html-text[82,91] exit:chunk-text[80,91] enter:attention-sequence[91,92] exit:attention-sequence[91,92] exit:emphasis[79,92] exit:chunk-text[79,92] exit:paragraph[79,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:paragraph[94,113] enter:chunk-text[94,112] enter:emphasis[94,112] enter:attention-sequence[94,95] exit:attention-sequence[94,95] enter:chunk-text[95,111] enter:data[95,97] exit:data[95,97] enter:html-text[97,111] exit:html-text[97,111] exit:chunk-text[95,111] enter:attention-sequence[111,112] exit:attention-sequence[111,112] exit:emphasis[94,112] exit:chunk-text[94,112] exit:paragraph[94,113] enter:line-ending-blank[113,114] exit:line-ending-blank[113,114] enter:paragraph[114,134] enter:chunk-text[114,133] enter:emphasis[114,133] enter:attention-sequence[114,115] exit:attention-sequence[114,115] enter:chunk-text[115,132] enter:data[115,117] exit:data[115,117] enter:autolink[117,132] enter:autolink-protocol[118,131] exit:autolink-protocol[118,131] exit:autolink[117,132] exit:chunk-text[115,132] enter:attention-sequence[132,133] exit:attention-sequence[132,133] exit:emphasis[114,133] exit:chunk-text[114,133] exit:paragraph[114,134] enter:line-ending-blank[134,135] exit:line-ending-blank[134,135] enter:paragraph[135,150] enter:chunk-text[135,149] enter:emphasis[135,149] enter:attention-sequence[135,136] exit:attention-sequence[135,136] enter:chunk-text[136,148] enter:data[136,138] exit:data[136,138] enter:html-text[138,148] exit:html-text[138,148] exit:chunk-text[136,148] enter:attention-sequence[148,149] exit:attention-sequence[148,149] exit:emphasis[135,149] exit:chunk-text[135,149] exit:paragraph[135,150] end=150
```

## parses: tree

```
Root[0,150]
  children[0]: Paragraph[0,33]
    children[0]: Text[0,9] value="Replace <"
    children[1]: Emphasis[9,15]
      children: Text[10,14] value="name"
    children[2]: Text[15,32] value="> with your name."
  children[1]: Paragraph[34,61]
    children[0]: Text[34,40] value="Pick <"
    children[1]: Emphasis[40,45] underscore
      children: Text[41,44] value="one"
    children[2]: Text[45,51] value="> or <"
    children[3]: Strong[51,58]
      children: Text[53,56] value="two"
    children[4]: Text[58,60] value=">."
  children[2]: Paragraph[62,78]
    children[0]: Emphasis[62,72]
      children: Text[63,71] value="foo <bar"
    children[1]: Text[72,77] value=" baz>"
  children[3]: Paragraph[79,93]
    children: Emphasis[79,92]
      children[0]: Text[80,82] value="a "
      children[1]: Html[82,91] value="<b x=\"*\">"
  children[4]: Paragraph[94,113]
    children: Emphasis[94,112]
      children[0]: Text[95,97] value="a "
      children[1]: Html[97,111] value="<b title=\">*\">"
  children[5]: Paragraph[114,134]
    children: Emphasis[114,133]
      children[0]: Text[115,117] value="a "
      children[1]: Link[117,132] autolink url[118,131]
        children: Text[118,131] value="http://x.y/*z"
  children[6]: Paragraph[135,150]
    children: Emphasis[135,149]
      children[0]: Text[136,138] value="a "
      children[1]: Html[138,148] value="<!-- * -->"
```

## prints {"mode":"beautify"}: code

```
Replace <*name*\> with your name\.

Pick <_one_\> or \<**two**\>\.

*foo <bar* baz>

*a <b x="*">*

*a <b title=">*">*

*a <http://x.y/*z>*

*a <!-- * -->*

```

## prints {"mode":"copy"}: code

```
Replace <*name*> with your name.

Pick <_one_> or <**two**>.

*foo <bar* baz>

*a <b x="*">*

*a <b title=">*">*

*a <http://x.y/*z>*

*a <!-- * -->*

```
