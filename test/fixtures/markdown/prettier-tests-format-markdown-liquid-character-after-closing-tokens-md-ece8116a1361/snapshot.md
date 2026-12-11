## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:thematic-break[20,24] exit:thematic-break[20,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,71] enter:chunk-text[25,70] enter:data[25,70] exit:data[25,70] exit:chunk-text[25,70] exit:paragraph[25,71] end=71
```

## parses: tree

```
Root[0,71]
  children[0]: Paragraph[0,19]
    children[0]: Text[0,13] value="{{ page.title"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,18] value="}} a"
  children[1]: ThematicBreak[20,24]
  children[2]: Paragraph[25,71]
    children[0]: Text[25,27] value="{%"
    children[1]: Text[27,28] value="\n"
    children[2]: Text[29,36] value="if user"
    children[3]: Text[36,37] value="\n"
    children[4]: Text[37,58] value="%} Hello, {{ user }}!"
    children[5]: Text[58,59] value="\n"
    children[6]: Text[59,70] value="{% endif %}"
```

## prints {"mode":"beautify"}: code

```
{{ page.title
}} a

***

{%
if user
%} Hello, {{ user }}!
{% endif %}
```

## prints {"mode":"copy"}: code

```
{{ page.title
}} a

---

{%
 if user
%} Hello, {{ user }}!
{% endif %}

```
