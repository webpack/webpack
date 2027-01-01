## tokenizes: tokens

```
enter:paragraph[0,82] enter:chunk-text[0,81] enter:data[0,4] exit:data[0,4] enter:data[4,18] exit:data[4,18] enter:data[18,31] exit:data[18,31] enter:data[31,44] exit:data[31,44] enter:data[44,56] exit:data[44,56] enter:data[56,72] exit:data[56,72] enter:data[72,81] exit:data[72,81] exit:chunk-text[0,81] exit:paragraph[0,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:paragraph[83,133] enter:chunk-text[83,132] enter:data[83,124] exit:data[83,124] enter:data[124,132] exit:data[124,132] exit:chunk-text[83,132] exit:paragraph[83,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:paragraph[134,163] enter:chunk-text[134,162] enter:data[134,162] exit:data[134,162] exit:chunk-text[134,162] exit:paragraph[134,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:paragraph[164,190] enter:chunk-text[164,189] enter:data[164,173] exit:data[164,173] enter:html-text[173,178] exit:html-text[173,178] enter:data[178,183] exit:data[178,183] enter:html-text[183,189] exit:html-text[183,189] exit:chunk-text[164,189] exit:paragraph[164,190] enter:line-ending-blank[190,191] exit:line-ending-blank[190,191] enter:paragraph[191,206] enter:chunk-text[191,205] enter:data[191,205] exit:data[191,205] exit:chunk-text[191,205] exit:paragraph[191,206] enter:line-ending-blank[206,207] exit:line-ending-blank[206,207] enter:code-indented[207,235] exit:code-indented[207,235] enter:line-ending-blank[235,236] exit:line-ending-blank[235,236] enter:paragraph[236,246] enter:chunk-text[236,245] enter:data[236,245] exit:data[236,245] exit:chunk-text[236,245] exit:paragraph[236,246] end=246
```

## parses: tree

```
Root[0,246]
  children[0]: Paragraph[0,82]
    children[0]: Text[0,56] value="Text[^text], twice[^text], list[^list], HTML[^html], two"
    children[1]: LinkReference[56,62] name="^two" value="^two"
      children: Text[57,61] value="^two"
    children[2]: Text[62,81] value=" and empty[^empty]."
  children[1]: Paragraph[83,133]
    children: Text[83,132] value="[^text]: Ends with a paragraph that calls[^text]."
  children[2]: Paragraph[134,163]
    children[0]: Text[134,142] value="[^list]:"
    children[1]: Text[142,143] value="\n"
    children[2]: Text[147,152] value="- one"
    children[3]: Text[152,153] value="\n"
    children[4]: Text[157,162] value="- two"
  children[3]: Paragraph[164,190]
    children[0]: Text[164,173] value="[^html]: "
    children[1]: Html[173,178] value="<div>"
    children[2]: Text[178,183] value="block"
    children[3]: Html[183,189] value="</div>"
  children[4]: Definition[191,206] name="^two" value="^two" url[199,205]
  children[5]: Code[207,235] value="Second with *emphasis*.\n" indented
  children[6]: Paragraph[236,246]
    children: Text[236,245] value="[^empty]:"
```

## prints {"mode":"beautify"}: code

```
Text[^text], twice[^text], list[^list], HTML[^html], two[^two] and empty[^empty].

[^text]: Ends with a paragraph that calls[^text].

[^list]:
\- one
\- two

[^html]: <div>block</div>

[^two]: First.

    Second with *emphasis*.

[^empty]:

```

## prints {"mode":"minify","dialect":"gfm","frontmatter":"yaml"}: code

```
Text[^text], twice[^text], list[^list], HTML[^html], two[^two] and empty[^empty].

[^text]: Ends with a paragraph that calls[^text].

[^list]: - one
    - two

[^html]: <div>block</div>

[^two]: First.

    Second with *emphasis*.

[^empty]:

```

## prints {"mode":"copy"}: code

```
Text[^text], twice[^text], list[^list], HTML[^html], two[^two] and empty[^empty].

[^text]: Ends with a paragraph that calls[^text].

[^list]:
    - one
    - two

[^html]: <div>block</div>

[^two]: First.

    Second with *emphasis*.

[^empty]:

```
