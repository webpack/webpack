## tokenizes: tokens

```
enter:paragraph[0,56] enter:chunk-text[0,55] enter:data[0,55] exit:data[0,55] exit:chunk-text[0,55] exit:paragraph[0,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:paragraph[57,79] enter:chunk-text[57,78] enter:data[57,78] exit:data[57,78] exit:chunk-text[57,78] exit:paragraph[57,79] enter:code-fenced[79,110] enter:code-fenced-fence[79,83] enter:code-fenced-fence-sequence[79,82] exit:code-fenced-fence-sequence[79,82] exit:code-fenced-fence[79,83] enter:code-fenced-value[83,106] exit:code-fenced-value[83,106] enter:code-fenced-fence[106,110] enter:code-fenced-fence-sequence[106,109] exit:code-fenced-fence-sequence[106,109] exit:code-fenced-fence[106,110] exit:code-fenced[79,110] enter:line-ending-blank[110,111] exit:line-ending-blank[110,111] enter:paragraph[111,131] enter:chunk-text[111,130] enter:data[111,130] exit:data[111,130] exit:chunk-text[111,130] exit:paragraph[111,131] enter:thematic-break[131,137] exit:thematic-break[131,137] enter:line-ending-blank[137,138] exit:line-ending-blank[137,138] enter:paragraph[138,166] enter:chunk-text[138,165] enter:data[138,165] exit:data[138,165] exit:chunk-text[138,165] exit:paragraph[138,166] enter:block-quote[166,188] enter:block-quote-prefix[166,168] exit:block-quote-prefix[166,168] enter:chunk-text[168,187] enter:data[168,187] exit:data[168,187] exit:chunk-text[168,187] exit:block-quote[166,188] enter:line-ending-blank[188,189] exit:line-ending-blank[188,189] enter:paragraph[189,211] enter:chunk-text[189,210] enter:data[189,210] exit:data[189,210] exit:chunk-text[189,210] exit:paragraph[189,211] enter:list-unordered[211,230] enter:list-item[211,230] enter:list-item-prefix[211,212] enter:list-item-marker[211,212] exit:list-item-marker[211,212] exit:list-item-prefix[211,212] enter:chunk-text[213,229] enter:data[213,229] exit:data[213,229] exit:chunk-text[213,229] exit:list-item[211,230] exit:list-unordered[211,230] enter:line-ending-blank[230,231] exit:line-ending-blank[230,231] enter:paragraph[231,252] enter:chunk-text[231,251] enter:data[231,251] exit:data[231,251] exit:chunk-text[231,251] exit:paragraph[231,252] enter:html-flow[252,279] exit:html-flow[252,279] enter:line-ending-blank[279,280] exit:line-ending-blank[279,280] enter:paragraph[280,330] enter:chunk-text[280,329] enter:data[280,300] exit:data[280,300] enter:html-text[300,306] exit:html-text[300,306] enter:data[306,322] exit:data[306,322] enter:html-text[322,329] exit:html-text[322,329] exit:chunk-text[280,329] exit:paragraph[280,330] enter:line-ending-blank[330,331] exit:line-ending-blank[330,331] enter:paragraph[331,350] enter:chunk-text[331,349] enter:data[331,337] exit:data[331,337] enter:data[337,344] exit:data[337,344] enter:data[344,349] exit:data[344,349] exit:chunk-text[331,349] exit:paragraph[331,350] enter:line-ending-blank[350,351] exit:line-ending-blank[350,351] enter:paragraph[351,367] enter:chunk-text[351,366] enter:data[351,366] exit:data[351,366] exit:chunk-text[351,366] exit:paragraph[351,367] enter:line-ending-blank[367,368] exit:line-ending-blank[367,368] enter:html-flow[368,385] exit:html-flow[368,385] enter:line-ending-blank[385,386] exit:line-ending-blank[385,386] enter:paragraph[386,405] enter:chunk-text[386,404] enter:html-text[386,392] exit:html-text[386,392] enter:data[392,397] exit:data[392,397] enter:html-text[397,404] exit:html-text[397,404] exit:chunk-text[386,404] exit:paragraph[386,405] end=405
```

## parses: tree

```
Root[0,405]
  children[0]: Paragraph[0,56]
    children[0]: Text[0,11] value="hello world"
    children[1]: Text[11,12] value="\n"
    children[2]: Text[16,33] value="text after spaces"
    children[3]: Text[33,34] value="\n"
    children[4]: Text[38,55] value="text after spaces"
  children[1]: Paragraph[57,79]
    children: Text[57,78] value="paragraph before code"
  children[2]: Code[79,110] value="text inside block code\n"
  children[3]: Paragraph[111,131]
    children: Text[111,130] value="paragraph before hr"
  children[4]: ThematicBreak[131,137]
  children[5]: Paragraph[138,166]
    children: Text[138,165] value="paragraph before blockquote"
  children[6]: Blockquote[166,188]
    children: Paragraph[168,188]
      children: Text[168,187] value="text for blockquote"
  children[7]: Paragraph[189,211]
    children: Text[189,210] value="paragraph before list"
  children[8]: List[211,230]
    children: ListItem[211,230]
      children: Paragraph[213,230]
        children: Text[213,229] value="text inside list"
  children[9]: Paragraph[231,252]
    children: Text[231,251] value="paragraph before div"
  children[10]: Html[252,279] value="<div>text inside div</div>\n"
  children[11]: Paragraph[280,330]
    children[0]: Text[280,299] value="paragraph with span"
    children[1]: Text[299,300] value="\n"
    children[2]: Html[300,306] value="<span>"
    children[3]: Text[306,322] value="text inside span"
    children[4]: Html[322,329] value="</span>"
  children[12]: Paragraph[331,350]
    children[0]: Text[331,337] value="hello "
    children[1]: LinkReference[337,349] name="how" value="how"
      children: Text[338,343] value="world"
  children[13]: Definition[351,367] name="how" value="how" url[358,366]
  children[14]: Html[368,385] value="<div>hello</div>\n"
  children[15]: Paragraph[386,405]
    children[0]: Html[386,392] value="<span>"
    children[1]: Text[392,397] value="hello"
    children[2]: Html[397,404] value="</span>"
```

## prints {"mode":"beautify"}: code

````
hello world
text after spaces
text after spaces

paragraph before code

```
text inside block code
```

paragraph before hr

***

paragraph before blockquote

> text for blockquote

paragraph before list

* text inside list

paragraph before div

<div>text inside div</div>

paragraph with span
<span>text inside span</span>

hello [world][how]

[how]: /are/you

<div>hello</div>

<span>hello</span>

````

## prints {"mode":"copy"}: code

````
hello world
    text after spaces
    text after spaces

paragraph before code
```
text inside block code
```

paragraph before hr
* * *

paragraph before blockquote
> text for blockquote

paragraph before list
* text inside list

paragraph before div
<div>text inside div</div>

paragraph with span
<span>text inside span</span>

hello [world][how]

[how]: /are/you

<div>hello</div>

<span>hello</span>

````
