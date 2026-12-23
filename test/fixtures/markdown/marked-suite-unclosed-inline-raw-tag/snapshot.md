## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,12] exit:data[0,12] enter:html-text[12,18] exit:html-text[12,18] enter:data[18,22] exit:data[18,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,77] enter:chunk-text[24,76] enter:data[24,76] exit:data[24,76] exit:chunk-text[24,76] exit:paragraph[24,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:paragraph[78,100] enter:chunk-text[78,99] enter:data[78,90] exit:data[78,90] enter:html-text[90,95] exit:html-text[90,95] enter:data[95,99] exit:data[95,99] exit:chunk-text[78,99] exit:paragraph[78,100] enter:line-ending-blank[100,101] exit:line-ending-blank[100,101] enter:atx-heading[101,147] enter:atx-heading-sequence[101,102] exit:atx-heading-sequence[101,102] enter:atx-heading-text[103,146] enter:chunk-text[103,146] enter:data[103,146] exit:data[103,146] exit:chunk-text[103,146] exit:atx-heading-text[103,146] exit:atx-heading[101,147] enter:line-ending-blank[147,148] exit:line-ending-blank[147,148] enter:paragraph[148,170] enter:chunk-text[148,169] enter:data[148,160] exit:data[148,160] enter:html-text[160,165] exit:html-text[160,165] enter:data[165,169] exit:data[165,169] exit:chunk-text[148,169] exit:paragraph[148,170] enter:line-ending-blank[170,171] exit:line-ending-blank[170,171] enter:list-unordered[171,219] enter:list-item[171,219] enter:list-item-prefix[171,172] enter:list-item-marker[171,172] exit:list-item-marker[171,172] exit:list-item-prefix[171,172] enter:chunk-text[173,218] enter:data[173,218] exit:data[173,218] exit:chunk-text[173,218] exit:list-item[171,219] exit:list-unordered[171,219] enter:line-ending-blank[219,220] exit:line-ending-blank[219,220] enter:paragraph[220,335] enter:chunk-text[220,334] enter:data[220,239] exit:data[220,239] enter:html-text[239,245] exit:html-text[239,245] enter:data[245,250] exit:data[245,250] enter:html-text[250,257] exit:html-text[250,257] enter:data[257,278] exit:data[257,278] enter:html-text[278,284] exit:html-text[278,284] enter:data[284,303] exit:data[284,303] enter:html-text[303,310] exit:html-text[303,310] enter:data[310,334] exit:data[310,334] exit:chunk-text[220,334] exit:paragraph[220,335] end=335
```

## parses: tree

```
Root[0,335]
  children[0]: Paragraph[0,23]
    children[0]: Text[0,12] value="an unclosed "
    children[1]: Html[12,18] value="<code>"
    children[2]: Text[18,22] value=" tag"
  children[1]: Paragraph[24,77]
    children: Text[24,76] value="does not leak into the next paragraph: 1 < 2 & 3 > 2"
  children[2]: Paragraph[78,100]
    children[0]: Text[78,90] value="an unclosed "
    children[1]: Html[90,95] value="<pre>"
    children[2]: Text[95,99] value=" tag"
  children[3]: Heading[101,147] value=1
    children: Text[103,146] value="does not leak into a heading: 1 < 2 & 3 > 2"
  children[4]: Paragraph[148,170]
    children[0]: Text[148,160] value="an unclosed "
    children[1]: Html[160,165] value="<kbd>"
    children[2]: Text[165,169] value=" tag"
  children[5]: List[171,219]
    children: ListItem[171,219]
      children: Paragraph[173,219]
        children: Text[173,218] value="does not leak into a list item: 1 < 2 & 3 > 2"
  children[6]: Paragraph[220,335]
    children[0]: Text[220,239] value="within a paragraph "
    children[1]: Html[239,245] value="<code>"
    children[2]: Text[245,250] value="a & b"
    children[3]: Html[250,257] value="</code>"
    children[4]: Text[257,277] value=" is still raw, as is"
    children[5]: Text[277,278] value="\n"
    children[6]: Html[278,284] value="<code>"
    children[7]: Text[284,289] value="a & b"
    children[8]: Text[289,290] value="\n"
    children[9]: Text[290,303] value="across a line"
    children[10]: Html[303,310] value="</code>"
    children[11]: Text[310,334] value=" but not after it: 1 < 2"
```

## prints {"mode":"beautify"}: code

```
an unclosed <code> tag

does not leak into the next paragraph: 1 < 2 & 3 > 2

an unclosed <pre> tag

# does not leak into a heading: 1 < 2 & 3 > 2

an unclosed <kbd> tag

- does not leak into a list item: 1 < 2 & 3 > 2

within a paragraph <code>a & b</code> is still raw, as is
<code>a & b
across a line</code> but not after it: 1 < 2

```
