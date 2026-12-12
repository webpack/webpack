## tokenizes: tokens

```
enter:paragraph[0,197] enter:chunk-text[0,196] enter:data[0,196] exit:data[0,196] exit:chunk-text[0,196] exit:paragraph[0,197] enter:line-ending-blank[197,198] exit:line-ending-blank[197,198] enter:paragraph[198,359] enter:chunk-text[198,358] enter:data[198,201] exit:data[198,201] enter:code-text[201,209] enter:code-text-sequence[201,202] exit:code-text-sequence[201,202] enter:code-text-data[202,208] exit:code-text-data[202,208] enter:code-text-sequence[208,209] exit:code-text-sequence[208,209] exit:code-text[201,209] enter:data[209,219] exit:data[209,219] enter:link[219,304] enter:label-link[219,241] enter:label-marker[219,220] exit:label-marker[219,220] enter:label-text[220,240] enter:chunk-text[220,240] enter:code-text[220,240] enter:code-text-sequence[220,221] exit:code-text-sequence[220,221] enter:code-text-data[221,239] exit:code-text-data[221,239] enter:code-text-sequence[239,240] exit:code-text-sequence[239,240] exit:code-text[220,240] exit:chunk-text[220,240] exit:label-text[220,240] enter:label-marker[240,241] exit:label-marker[240,241] exit:label-link[219,241] enter:resource[241,304] enter:resource-destination[242,303] exit:resource-destination[242,303] exit:resource[241,304] exit:link[219,304] enter:data[304,358] exit:data[304,358] exit:chunk-text[198,358] exit:paragraph[198,359] enter:line-ending-blank[359,360] exit:line-ending-blank[359,360] enter:thematic-break[360,364] exit:thematic-break[360,364] enter:line-ending-blank[364,365] exit:line-ending-blank[364,365] enter:paragraph[365,417] enter:chunk-text[365,416] enter:data[365,416] exit:data[365,416] exit:chunk-text[365,416] exit:paragraph[365,417] enter:line-ending-blank[417,418] exit:line-ending-blank[417,418] enter:thematic-break[418,422] exit:thematic-break[418,422] enter:line-ending-blank[422,423] exit:line-ending-blank[422,423] enter:paragraph[423,475] enter:chunk-text[423,474] enter:data[423,474] exit:data[423,474] exit:chunk-text[423,474] exit:paragraph[423,475] enter:line-ending-blank[475,476] exit:line-ending-blank[475,476] enter:thematic-break[476,480] exit:thematic-break[476,480] enter:line-ending-blank[480,481] exit:line-ending-blank[480,481] enter:paragraph[481,505] enter:chunk-text[481,504] enter:data[481,504] exit:data[481,504] exit:chunk-text[481,504] exit:paragraph[481,505] enter:line-ending-blank[505,506] exit:line-ending-blank[505,506] enter:thematic-break[506,510] exit:thematic-break[506,510] enter:line-ending-blank[510,511] exit:line-ending-blank[510,511] enter:paragraph[511,535] enter:chunk-text[511,534] enter:data[511,534] exit:data[511,534] exit:chunk-text[511,534] exit:paragraph[511,535] enter:line-ending-blank[535,536] exit:line-ending-blank[535,536] enter:thematic-break[536,540] exit:thematic-break[536,540] enter:line-ending-blank[540,541] exit:line-ending-blank[540,541] enter:paragraph[541,554] enter:chunk-text[541,553] enter:data[541,553] exit:data[541,553] exit:chunk-text[541,553] exit:paragraph[541,554] enter:line-ending-blank[554,555] exit:line-ending-blank[554,555] enter:thematic-break[555,559] exit:thematic-break[555,559] enter:line-ending-blank[559,560] exit:line-ending-blank[559,560] enter:paragraph[560,575] enter:chunk-text[560,574] enter:data[560,574] exit:data[560,574] exit:chunk-text[560,574] exit:paragraph[560,575] end=575
```

## parses: tree

```
Root[0,575]
  children[0]: Paragraph[0,197]
    children: Text[0,196] value="Taken from https://github.com/mdn/content/blob/3f221b9845703eb21db70cdc321f843d5c1c072b/files/en-us/webassembly/reference/javascript_interface/module/customsections_static/index.md?plain=1#L32-L33"
  children[1]: Paragraph[198,359]
    children[0]: Text[198,201] value="If "
    children[1]: InlineCode[201,209] value="module"
    children[2]: Text[209,219] value=" is not a "
    children[3]: Link[219,304] url[242,303]
      children: InlineCode[220,240] value="WebAssembly.Module"
    children[4]: Text[304,323] value=" object instance, a"
    children[5]: Text[323,324] value="\n"
    children[6]: Text[324,358] value="{{jsxref(\"TypeError\")}} is thrown."
  children[2]: ThematicBreak[360,364]
  children[3]: Paragraph[365,417]
    children[0]: Text[365,369] value="text"
    children[1]: Text[369,370] value="\n"
    children[2]: Text[370,416] value="{% comment %} here is comment {% endcomment %}"
  children[4]: ThematicBreak[418,422]
  children[5]: Paragraph[423,475]
    children[0]: Text[423,427] value="text"
    children[1]: Text[427,428] value="\n"
    children[2]: Text[428,474] value="{{ comment }} here is comment {{ endcomment }}"
  children[6]: ThematicBreak[476,480]
  children[7]: Paragraph[481,505]
    children[0]: Text[481,485] value="text"
    children[1]: Text[485,486] value="\n"
    children[2]: Text[486,504] value="{% comment %} text"
  children[8]: ThematicBreak[506,510]
  children[9]: Paragraph[511,535]
    children[0]: Text[511,515] value="text"
    children[1]: Text[515,516] value="\n"
    children[2]: Text[516,534] value="{{ comment }} text"
  children[10]: ThematicBreak[536,540]
  children[11]: Paragraph[541,554]
    children[0]: Text[541,545] value="text"
    children[1]: Text[545,546] value="\n"
    children[2]: Text[546,553] value="{{abc}}"
  children[12]: ThematicBreak[555,559]
  children[13]: Paragraph[560,575]
    children[0]: Text[560,564] value="text"
    children[1]: Text[564,565] value="\n"
    children[2]: Text[565,574] value="{% tag %}"
```

## prints {"mode":"beautify"}: code

```
Taken from https://github.com/mdn/content/blob/3f221b9845703eb21db70cdc321f843d5c1c072b/files/en-us/webassembly/reference/javascript_interface/module/customsections_static/index.md?plain=1#L32-L33

If `module` is not a [`WebAssembly.Module`](/en-US/docs/WebAssembly/Reference/JavaScript_interface/Module) object instance, a
{{jsxref("TypeError")}} is thrown.

***

text
{% comment %} here is comment {% endcomment %}

***

text
{{ comment }} here is comment {{ endcomment }}

***

text
{% comment %} text

***

text
{{ comment }} text

***

text
{{abc}}

***

text
{% tag %}
```

## prints {"mode":"copy"}: code

```
Taken from https://github.com/mdn/content/blob/3f221b9845703eb21db70cdc321f843d5c1c072b/files/en-us/webassembly/reference/javascript_interface/module/customsections_static/index.md?plain=1#L32-L33

If `module` is not a [`WebAssembly.Module`](/en-US/docs/WebAssembly/Reference/JavaScript_interface/Module) object instance, a
{{jsxref("TypeError")}} is thrown.

---

text
{% comment %} here is comment {% endcomment %}

---

text
{{ comment }} here is comment {{ endcomment }}

---

text
{% comment %} text

---

text
{{ comment }} text

---

text
{{abc}}

---

text
{% tag %}

```
