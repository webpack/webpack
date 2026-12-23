## tokenizes: tokens

```
enter:setext-heading[0,25] enter:chunk-text[0,20] enter:autolink[0,20] enter:autolink-protocol[1,19] exit:autolink-protocol[1,19] exit:autolink[0,20] exit:chunk-text[0,20] enter:setext-heading-line[21,25] exit:setext-heading-line[21,25] exit:setext-heading[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:setext-heading[26,49] enter:chunk-text[26,44] enter:autolink[26,44] enter:autolink-email[27,43] exit:autolink-email[27,43] exit:autolink[26,44] exit:chunk-text[26,44] enter:setext-heading-line[45,49] exit:setext-heading-line[45,49] exit:setext-heading[26,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:setext-heading[50,65] enter:chunk-text[50,60] enter:data[50,54] exit:data[50,54] enter:html-text[54,60] exit:html-text[54,60] exit:chunk-text[50,60] enter:setext-heading-line[61,65] exit:setext-heading-line[61,65] exit:setext-heading[50,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,70] enter:chunk-text[66,69] enter:data[66,69] exit:data[66,69] exit:chunk-text[66,69] exit:paragraph[66,70] enter:html-flow[70,80] exit:html-flow[70,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Heading[0,25] value=1 setext
    children: Link[0,20] autolink url[1,19]
      children: Text[1,19] value="http://example.com"
  children[1]: Heading[26,49] value=2 setext
    children: Link[26,44] autolink email url[27,43]
      children: Text[27,43] value="user@example.com"
  children[2]: Heading[50,65] value=1 setext
    children[0]: Text[50,53] value="foo"
    children[1]: Text[53,54] value="\n"
    children[2]: Html[54,60] value="<span>"
  children[3]: Paragraph[66,70]
    children: Text[66,69] value="foo"
  children[4]: Html[70,80] value="<div>\n===\n"
```

## prints {"mode":"beautify"}: code

```
<http://example.com>
===

<user@example.com>
---

foo
<span>
===

foo

<div>
===

```

## prints {"mode":"copy"}: code

```
<http://example.com>
===

<user@example.com>
---

foo
<span>
===

foo
<div>
===

```
