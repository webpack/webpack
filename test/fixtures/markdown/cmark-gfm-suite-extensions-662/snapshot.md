## tokenizes: tokens

```
enter:paragraph[0,58] enter:chunk-text[0,57] enter:data[0,8] exit:data[0,8] enter:html-text[8,13] exit:html-text[8,13] enter:data[13,28] exit:data[13,28] enter:strong[28,36] enter:attention-sequence[28,30] exit:attention-sequence[28,30] enter:chunk-text[30,34] enter:data[30,34] exit:data[30,34] exit:chunk-text[30,34] enter:attention-sequence[34,36] exit:attention-sequence[34,36] exit:strong[28,36] enter:data[36,37] exit:data[36,37] enter:html-text[37,45] exit:html-text[37,45] enter:data[45,47] exit:data[45,47] enter:html-text[47,56] exit:html-text[47,56] enter:data[56,57] exit:data[56,57] exit:chunk-text[0,57] exit:paragraph[0,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:html-flow[59,124] exit:html-flow[59,124] enter:line-ending-blank[124,125] exit:line-ending-blank[124,125] enter:paragraph[125,156] enter:chunk-text[125,155] enter:data[125,144] exit:data[125,144] enter:html-text[144,154] exit:html-text[144,154] enter:data[154,155] exit:data[154,155] exit:chunk-text[125,155] exit:paragraph[125,156] enter:line-ending-blank[156,157] exit:line-ending-blank[156,157] enter:html-flow[157,191] exit:html-flow[157,191] enter:line-ending-blank[191,192] exit:line-ending-blank[191,192] enter:html-flow[192,247] exit:html-flow[192,247] enter:line-ending-blank[247,248] exit:line-ending-blank[247,248] enter:paragraph[248,278] enter:chunk-text[248,277] enter:data[248,253] exit:data[248,253] enter:html-text[253,262] exit:html-text[253,262] enter:data[262,266] exit:data[262,266] enter:html-text[266,276] exit:html-text[266,276] enter:data[276,277] exit:data[276,277] exit:chunk-text[248,277] exit:paragraph[248,278] enter:line-ending-blank[278,279] exit:line-ending-blank[278,279] enter:html-flow[279,320] exit:html-flow[279,320] enter:paragraph[320,363] enter:chunk-text[320,362] enter:data[320,362] exit:data[320,362] exit:chunk-text[320,362] exit:paragraph[320,363] enter:html-flow[363,488] exit:html-flow[363,488] enter:html-flow[488,543] exit:html-flow[488,543] enter:html-flow[543,551] exit:html-flow[543,551] enter:html-flow[551,566] exit:html-flow[551,566] end=566
```

## parses: tree

```
Root[0,566]
  children[0]: Paragraph[0,58]
    children[0]: Text[0,8] value="This is "
    children[1]: Html[8,13] value="<xmp>"
    children[2]: Text[13,28] value=" not okay, but "
    children[3]: Strong[28,36]
      children: Text[30,34] value="this"
    children[4]: Text[36,37] value=" "
    children[5]: Html[37,45] value="<strong>"
    children[6]: Text[45,47] value="is"
    children[7]: Html[47,56] value="</strong>"
    children[8]: Text[56,57] value="."
  children[1]: Html[59,124] value="<p>This is <xmp> not okay, but **this** <strong>is</strong>.</p>\n"
  children[2]: Paragraph[125,156]
    children[0]: Text[125,144] value="Nope, I won't have "
    children[1]: Html[144,154] value="<textarea>"
    children[2]: Text[154,155] value="."
  children[3]: Html[157,191] value="<p>No <textarea> here either.</p>\n"
  children[4]: Html[192,247] value="<p>This <random /> <thing> is okay</thing> though.</p>\n"
  children[5]: Paragraph[248,278]
    children[0]: Text[248,253] value="Yep, "
    children[1]: Html[253,262] value="<totally>"
    children[2]: Text[262,266] value="okay"
    children[3]: Html[266,276] value="</totally>"
    children[4]: Text[276,277] value="."
  children[6]: Html[279,320] value="<!-- HTML comments are okay, though. -->\n"
  children[7]: Paragraph[320,363]
    children[0]: Text[320,344] value="<!- But we're strict. ->"
    children[1]: Text[344,345] value="\n"
    children[2]: Text[345,362] value="<! No nonsense. >"
  children[8]: Html[363,488] value="<!-- Leave multiline comments the heck alone, though, okay?\nEven with {\"x\":\"y\"} or 1 > 2 or whatever. Even **markdown**.\n-->\n"
  children[9]: Html[488,543] value="<!--- Support everything CommonMark's parser does. -->\n"
  children[10]: Html[543,551] value="<!---->\n"
  children[11]: Html[551,566] value="<!--thistoo-->\n"
```

## prints {"mode":"beautify"}: code

```
This is <xmp> not okay, but **this** <strong>is</strong>.

<p>This is <xmp> not okay, but **this** <strong>is</strong>.</p>

Nope, I won't have <textarea>.

<p>No <textarea> here either.</p>

<p>This <random /> <thing> is okay</thing> though.</p>

Yep, <totally>okay</totally>.

<!-- HTML comments are okay, though. -->

<!- But we're strict. ->
<! No nonsense. >

<!-- Leave multiline comments the heck alone, though, okay?
Even with {"x":"y"} or 1 > 2 or whatever. Even **markdown**.
-->

<!--- Support everything CommonMark's parser does. -->

<!---->

<!--thistoo-->

```

## prints {"mode":"copy"}: code

```
This is <xmp> not okay, but **this** <strong>is</strong>.

<p>This is <xmp> not okay, but **this** <strong>is</strong>.</p>

Nope, I won't have <textarea>.

<p>No <textarea> here either.</p>

<p>This <random /> <thing> is okay</thing> though.</p>

Yep, <totally>okay</totally>.

<!-- HTML comments are okay, though. -->
<!- But we're strict. ->
<! No nonsense. >
<!-- Leave multiline comments the heck alone, though, okay?
Even with {"x":"y"} or 1 > 2 or whatever. Even **markdown**.
-->
<!--- Support everything CommonMark's parser does. -->
<!---->
<!--thistoo-->

```
