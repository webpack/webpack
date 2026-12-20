## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,71] enter:chunk-text[6,70] enter:data[6,70] exit:data[6,70] exit:chunk-text[6,70] exit:paragraph[6,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,76] enter:chunk-text[72,75] enter:data[72,75] exit:data[72,75] exit:chunk-text[72,75] exit:paragraph[72,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,106] enter:chunk-text[77,105] enter:html-text[77,101] exit:html-text[77,101] enter:html-text[101,105] exit:html-text[101,105] exit:chunk-text[77,105] exit:paragraph[77,106] enter:atx-heading[106,212] enter:atx-heading-sequence[106,107] exit:atx-heading-sequence[106,107] enter:atx-heading-text[108,211] enter:chunk-text[108,211] enter:link[108,198] enter:label-link[108,123] enter:label-marker[108,109] exit:label-marker[108,109] enter:label-text[109,122] enter:chunk-text[109,122] enter:data[109,122] exit:data[109,122] exit:chunk-text[109,122] exit:label-text[109,122] enter:label-marker[122,123] exit:label-marker[122,123] exit:label-link[108,123] enter:resource[123,198] enter:resource-destination[124,197] exit:resource-destination[124,197] exit:resource[123,198] exit:link[108,198] enter:data[198,211] exit:data[198,211] exit:chunk-text[108,211] exit:atx-heading-text[108,211] exit:atx-heading[106,212] enter:line-ending-blank[212,213] exit:line-ending-blank[212,213] enter:thematic-break[213,217] exit:thematic-break[213,217] enter:line-ending-blank[217,218] exit:line-ending-blank[217,218] enter:paragraph[218,247] enter:chunk-text[218,246] enter:html-text[218,242] exit:html-text[218,242] enter:html-text[242,246] exit:html-text[242,246] exit:chunk-text[218,246] exit:paragraph[218,247] enter:line-ending-blank[247,248] exit:line-ending-blank[247,248] enter:atx-heading[248,354] enter:atx-heading-sequence[248,249] exit:atx-heading-sequence[248,249] enter:atx-heading-text[250,353] enter:chunk-text[250,353] enter:link[250,340] enter:label-link[250,265] enter:label-marker[250,251] exit:label-marker[250,251] enter:label-text[251,264] enter:chunk-text[251,264] enter:data[251,264] exit:data[251,264] exit:chunk-text[251,264] exit:label-text[251,264] enter:label-marker[264,265] exit:label-marker[264,265] exit:label-link[250,265] enter:resource[265,340] enter:resource-destination[266,339] exit:resource-destination[266,339] exit:resource[265,340] exit:link[250,340] enter:data[340,353] exit:data[340,353] exit:chunk-text[250,353] exit:atx-heading-text[250,353] exit:atx-heading[248,354] end=354
```

## parses: tree

```
Root[0,354]
  children[0]: Html[0,76] value="<!--\n\nI guess it doesn't matter for new lines between anchor and title\n\n-->\n"
  children[1]: Paragraph[77,106]
    children[0]: Html[77,101] value="<a name=\"2.0.0-alpha.1\">"
    children[1]: Html[101,105] value="</a>"
  children[2]: Heading[106,212] value=1
    children[0]: Link[108,198] url[124,197]
      children: Text[109,122] value="2.0.0-alpha.1"
    children[1]: Text[198,211] value=" (2018-03-22)"
  children[3]: ThematicBreak[213,217]
  children[4]: Paragraph[218,247]
    children[0]: Html[218,242] value="<a name=\"2.0.0-alpha.1\">"
    children[1]: Html[242,246] value="</a>"
  children[5]: Heading[248,354] value=1
    children[0]: Link[250,340] url[266,339]
      children: Text[251,264] value="2.0.0-alpha.1"
    children[1]: Text[340,353] value=" (2018-03-22)"
```

## prints {"mode":"beautify"}: code

```
<!--

I guess it doesn't matter for new lines between anchor and title

-->

<a name="2.0.0-alpha.1"></a>

# [2.0.0-alpha.1](https://github.com/formio/angular-formio/compare/v2.0.0-alpha.1...v1.18.0) (2018-03-22)

***

<a name="2.0.0-alpha.1"></a>

# [2.0.0-alpha.1](https://github.com/formio/angular-formio/compare/v2.0.0-alpha.1...v1.18.0) (2018-03-22)

```

## prints {"mode":"copy"}: code

```
<!--

I guess it doesn't matter for new lines between anchor and title

-->

<a name="2.0.0-alpha.1"></a>
# [2.0.0-alpha.1](https://github.com/formio/angular-formio/compare/v2.0.0-alpha.1...v1.18.0) (2018-03-22)

---

<a name="2.0.0-alpha.1"></a>

# [2.0.0-alpha.1](https://github.com/formio/angular-formio/compare/v2.0.0-alpha.1...v1.18.0) (2018-03-22)

```
