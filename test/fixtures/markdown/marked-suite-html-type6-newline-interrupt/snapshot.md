## tokenizes: tokens

```
enter:paragraph[0,2] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] exit:paragraph[0,2] enter:html-flow[2,27] exit:html-flow[2,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,30] enter:chunk-text[28,29] enter:data[28,29] exit:data[28,29] exit:chunk-text[28,29] exit:paragraph[28,30] enter:html-flow[30,38] exit:html-flow[30,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,41] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] exit:paragraph[39,41] enter:html-flow[41,71] exit:html-flow[41,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:block-quote[72,76] enter:block-quote-prefix[72,74] exit:block-quote-prefix[72,74] enter:chunk-text[74,75] enter:data[74,75] exit:data[74,75] exit:chunk-text[74,75] exit:block-quote[72,76] enter:html-flow[76,101] exit:html-flow[76,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:list-unordered[102,106] enter:list-item[102,106] enter:list-item-prefix[102,103] enter:list-item-marker[102,103] exit:list-item-marker[102,103] exit:list-item-prefix[102,103] enter:chunk-text[104,105] enter:data[104,105] exit:data[104,105] exit:chunk-text[104,105] exit:list-item[102,106] exit:list-unordered[102,106] enter:html-flow[106,131] exit:html-flow[106,131] enter:line-ending-blank[131,132] exit:line-ending-blank[131,132] enter:paragraph[132,143] enter:chunk-text[132,142] enter:data[132,134] exit:data[132,134] enter:html-text[134,142] exit:html-text[134,142] exit:chunk-text[132,142] exit:paragraph[132,143] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:paragraph[144,159] enter:chunk-text[144,158] enter:data[144,146] exit:data[144,146] enter:html-text[146,158] exit:html-text[146,158] exit:chunk-text[144,158] exit:paragraph[144,159] enter:line-ending-blank[159,160] exit:line-ending-blank[159,160] enter:paragraph[160,171] enter:chunk-text[160,170] enter:data[160,162] exit:data[160,162] enter:html-text[162,170] exit:html-text[162,170] exit:chunk-text[160,170] exit:paragraph[160,171] enter:line-ending-blank[171,172] exit:line-ending-blank[171,172] enter:paragraph[172,174] enter:chunk-text[172,173] enter:data[172,173] exit:data[172,173] exit:chunk-text[172,173] exit:paragraph[172,174] enter:html-flow[174,182] exit:html-flow[174,182] enter:line-ending-blank[182,183] exit:line-ending-blank[182,183] enter:paragraph[183,185] enter:chunk-text[183,184] enter:data[183,184] exit:data[183,184] exit:chunk-text[183,184] exit:paragraph[183,185] enter:html-flow[185,201] exit:html-flow[185,201] enter:line-ending-blank[201,202] exit:line-ending-blank[201,202] enter:paragraph[202,204] enter:chunk-text[202,203] enter:data[202,203] exit:data[202,203] exit:chunk-text[202,203] exit:paragraph[202,204] enter:html-flow[204,209] exit:html-flow[204,209] end=209
```

## parses: tree

```
Root[0,209]
  children[0]: Paragraph[0,2]
    children: Text[0,1] value="a"
  children[1]: Html[2,27] value="<div\nclass=\"x\">\nx\n</div>\n"
  children[2]: Paragraph[28,30]
    children: Text[28,29] value="a"
  children[3]: Html[30,38] value="</div\n>\n"
  children[4]: Paragraph[39,41]
    children: Text[39,40] value="a"
  children[5]: Html[41,71] value="   <table\nclass=\"x\">\n</table>\n"
  children[6]: Blockquote[72,76]
    children: Paragraph[74,76]
      children: Text[74,75] value="a"
  children[7]: Html[76,101] value="<div\nclass=\"x\">\nx\n</div>\n"
  children[8]: List[102,106]
    children: ListItem[102,106]
      children: Paragraph[104,106]
        children: Text[104,105] value="a"
  children[9]: Html[106,131] value="<div\nclass=\"x\">\nx\n</div>\n"
  children[10]: Paragraph[132,143]
    children[0]: Text[132,133] value="a"
    children[1]: Text[133,134] value="\n"
    children[2]: Html[134,142] value="<span\nx>"
  children[11]: Paragraph[144,159]
    children[0]: Text[144,145] value="a"
    children[1]: Text[145,146] value="\n"
    children[2]: Html[146,158] value="<x-widget\nx>"
  children[12]: Paragraph[160,171]
    children[0]: Text[160,161] value="a"
    children[1]: Text[161,162] value="\n"
    children[2]: Html[162,170] value="<divx\nx>"
  children[13]: Paragraph[172,174]
    children: Text[172,173] value="a"
  children[14]: Html[174,182] value="</div\nx\n"
  children[15]: Paragraph[183,185]
    children: Text[183,184] value="a"
  children[16]: Html[185,201] value="<div\n===\n</div>\n"
  children[17]: Paragraph[202,204]
    children: Text[202,203] value="a"
  children[18]: Html[204,209] value="<div\n"
```

## prints {"mode":"beautify"}: code

```
a

<div
class="x">
x
</div>

a

</div
>

a

   <table
class="x">
</table>

> a

<div
class="x">
x
</div>

- a

<div
class="x">
x
</div>

a
<span
x>

a
<x-widget
x>

a
<divx
x>

a

</div
x

a

<div
===
</div>

a

<div

```

## prints {"mode":"copy"}: code

```
a
<div
class="x">
x
</div>

a
</div
>

a
   <table
class="x">
</table>

> a
<div
class="x">
x
</div>

- a
<div
class="x">
x
</div>

a
<span
x>

a
<x-widget
x>

a
<divx
x>

a
</div
x

a
<div
===
</div>

a
<div

```
