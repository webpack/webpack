## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,10] exit:data[0,10] enter:emphasis[10,21] enter:attention-sequence[10,11] exit:attention-sequence[10,11] enter:chunk-text[11,20] enter:data[11,20] exit:data[11,20] exit:chunk-text[11,20] enter:attention-sequence[20,21] exit:attention-sequence[20,21] exit:emphasis[10,21] enter:data[21,48] exit:data[21,48] exit:chunk-text[0,48] exit:paragraph[0,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,102] enter:chunk-text[50,101] enter:data[50,68] exit:data[50,68] enter:emphasis[68,76] enter:attention-sequence[68,69] exit:attention-sequence[68,69] enter:chunk-text[69,75] enter:data[69,75] exit:data[69,75] exit:chunk-text[69,75] enter:attention-sequence[75,76] exit:attention-sequence[75,76] exit:emphasis[68,76] enter:data[76,77] exit:data[76,77] enter:emphasis[77,82] enter:attention-sequence[77,78] exit:attention-sequence[77,78] enter:chunk-text[78,81] enter:data[78,81] exit:data[78,81] exit:chunk-text[78,81] enter:attention-sequence[81,82] exit:attention-sequence[81,82] exit:emphasis[77,82] enter:data[82,101] exit:data[82,101] exit:chunk-text[50,101] exit:paragraph[50,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:atx-heading[103,329] enter:atx-heading-sequence[103,104] exit:atx-heading-sequence[103,104] enter:atx-heading-text[105,328] enter:chunk-text[105,328] enter:data[105,123] exit:data[105,123] enter:link[123,233] enter:label-link[123,189] enter:label-marker[123,124] exit:label-marker[123,124] enter:label-text[124,188] enter:chunk-text[124,188] enter:data[124,188] exit:data[124,188] exit:chunk-text[124,188] exit:label-text[124,188] enter:label-marker[188,189] exit:label-marker[188,189] exit:label-link[123,189] enter:resource[189,233] enter:resource-destination[190,232] exit:resource-destination[190,232] exit:resource[189,233] exit:link[123,233] enter:data[233,234] exit:data[233,234] enter:link[234,311] enter:label-link[234,270] enter:label-marker[234,235] exit:label-marker[234,235] enter:label-text[235,269] enter:chunk-text[235,269] enter:data[235,269] exit:data[235,269] exit:chunk-text[235,269] exit:label-text[235,269] enter:label-marker[269,270] exit:label-marker[269,270] exit:label-link[234,270] enter:resource[270,311] enter:resource-destination[271,310] exit:resource-destination[271,310] exit:resource[270,311] exit:link[234,311] enter:data[311,328] exit:data[311,328] exit:chunk-text[105,328] exit:atx-heading-text[105,328] exit:atx-heading[103,329] enter:line-ending-blank[329,330] exit:line-ending-blank[329,330] enter:paragraph[330,373] enter:chunk-text[330,372] enter:data[330,372] exit:data[330,372] exit:chunk-text[330,372] exit:paragraph[330,373] enter:line-ending-blank[373,374] exit:line-ending-blank[373,374] enter:paragraph[374,412] enter:chunk-text[374,411] enter:data[374,411] exit:data[374,411] exit:chunk-text[374,411] exit:paragraph[374,412] end=412
```

## parses: tree

```
Root[0,412]
  children[0]: Paragraph[0,49]
    children: Text[0,48] value="{% include_relative _installations/tarball.md %}"
  children[1]: Paragraph[50,102]
    children: Text[50,101] value="{% cloudinary nice_prefix_-_for_the_filename.jpg %}"
  children[2]: Heading[103,329] value=1
    children[0]: Text[105,117] value="Userscripts "
    children[1]: Html[117,123] value="<span>"
    children[2]: Link[123,233] url[190,232]
      children: Text[124,188] value="{% img github.svg alt:\"View on GitHub\" title:\"View on GitHub\" %}"
    children[3]: Text[233,234] value=" "
    children[4]: Link[234,311] url[271,310]
      children[0]: Text[235,241] value="Build "
      children[1]: Html[241,247] value="<span>"
      children[2]: Text[247,262] value="status loading…"
      children[3]: Html[262,269] value="</span>"
    children[5]: Text[311,321] value="{: .build}"
    children[6]: Html[321,328] value="</span>"
  children[3]: Paragraph[330,373]
    children: Text[330,372] value="{% css userscripts %}\n{% js userscripts %}"
  children[4]: Paragraph[374,412]
    children: Text[374,411] value="{{ foo\nmultiline\nwhere does it end }}"
```

## prints {"mode":"beautify"}: code

```
{% include_relative _installations/tarball.md %}

{% cloudinary nice_prefix_-_for_the_filename.jpg %}

# Userscripts <span>[{% img github.svg alt:"View on GitHub" title:"View on GitHub" %}](https://github.com/Charcoal-SE/Userscripts) [Build <span>status loading…</span>](//travis-ci.org/Charcoal-SE/userscripts){: .build}</span>

{% css userscripts %}
{% js userscripts %}

{{ foo
multiline
where does it end }}
```
