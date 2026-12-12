## tokenizes: tokens

```
enter:paragraph[0,146] enter:chunk-text[0,145] enter:data[0,117] exit:data[0,117] enter:data[117,145] exit:data[117,145] exit:chunk-text[0,145] exit:paragraph[0,146] enter:line-ending-blank[146,147] exit:line-ending-blank[146,147] enter:thematic-break[147,151] exit:thematic-break[147,151] enter:line-ending-blank[151,152] exit:line-ending-blank[151,152] enter:block-quote[152,158] enter:block-quote-prefix[152,154] exit:block-quote-prefix[152,154] enter:chunk-text[154,157] enter:data[154,157] exit:data[154,157] exit:chunk-text[154,157] exit:block-quote[152,158] enter:paragraph[158,168] enter:chunk-text[158,167] enter:data[158,167] exit:data[158,167] exit:chunk-text[158,167] exit:paragraph[158,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:thematic-break[169,173] exit:thematic-break[169,173] enter:line-ending-blank[173,174] exit:line-ending-blank[173,174] enter:paragraph[174,208] enter:chunk-text[174,207] enter:data[174,207] exit:data[174,207] exit:chunk-text[174,207] exit:paragraph[174,208] enter:line-ending-blank[208,209] exit:line-ending-blank[208,209] enter:thematic-break[209,213] exit:thematic-break[209,213] enter:line-ending-blank[213,214] exit:line-ending-blank[213,214] enter:paragraph[214,244] enter:chunk-text[214,243] enter:data[214,243] exit:data[214,243] exit:chunk-text[214,243] exit:paragraph[214,244] end=244
```

## parses: tree

```
Root[0,244]
  children[0]: Paragraph[0,146]
    children[0]: Text[0,37] value="{% macro param_table(params=None) -%}"
    children[1]: Text[37,38] value="\n"
    children[2]: Text[38,57] value="| Argument | Type |"
    children[3]: Text[57,58] value="\n"
    children[4]: Text[58,77] value="| -------- | ---- |"
    children[5]: Text[77,78] value="\n"
    children[6]: Text[78,103] value="{% set default_params = {"
    children[7]: Text[103,104] value="\n"
    children[8]: Text[108,125] value="\"model\": [\"str\"],"
    children[9]: Text[125,126] value="\n"
    children[10]: Text[126,130] value="} %}"
    children[11]: Text[130,131] value="\n"
    children[12]: Text[131,145] value="{% endmacro %}"
  children[1]: ThematicBreak[147,151]
  children[2]: Blockquote[152,168]
    children: Paragraph[154,168]
      children[0]: Text[154,157] value="abc"
      children[1]: Text[157,158] value="\n"
      children[2]: Text[158,167] value="{% abc %}"
  children[3]: ThematicBreak[169,173]
  children[4]: Paragraph[174,208]
    children: Text[174,207] value="Inline {{ liquid }} stays inline."
  children[5]: ThematicBreak[209,213]
  children[6]: Paragraph[214,244]
    children: Text[214,243] value="{% liquid %} followed by text"
```

## prints {"mode":"beautify"}: code

```
{% macro param_table(params=None) -%}
| Argument | Type |
| -------- | ---- |
{% set default_params = {
"model": ["str"],
} %}
{% endmacro %}

***

> abc
> {% abc %}

***

Inline {{ liquid }} stays inline.

***

{% liquid %} followed by text
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
{% macro param_table(params=None) -%}

| Argument | Type |
| --- | --- |
| {% set default_params = { |  |

    "model": ["str"],

} %}
{% endmacro %}

***

> abc
> {% abc %}

***

Inline {{ liquid }} stays inline.

***

{% liquid %} followed by text
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
{% macro param_table(params=None) -%}

| Argument | Type |
| --- | --- |
| {% set default_params = { |  |

    "model": ["str"],

} %}
{% endmacro %}

***

> abc
> {% abc %}

***

Inline {{ liquid }} stays inline.

***

{% liquid %} followed by text
```

## prints {"mode":"copy"}: code

```
{% macro param_table(params=None) -%}
| Argument | Type |
| -------- | ---- |
{% set default_params = {
    "model": ["str"],
} %}
{% endmacro %}

---

> abc
{% abc %}

---

Inline {{ liquid }} stays inline.

---

{% liquid %} followed by text

```
