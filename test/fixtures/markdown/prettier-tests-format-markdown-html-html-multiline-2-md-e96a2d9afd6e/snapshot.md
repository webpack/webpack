## tokenizes: tokens

```
enter:html-flow[0,80] exit:html-flow[0,80] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:html-flow[81,114] exit:html-flow[81,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,131] enter:chunk-text[115,130] enter:emphasis[115,122] enter:attention-sequence[115,116] exit:attention-sequence[115,116] enter:chunk-text[116,121] enter:data[116,121] exit:data[116,121] exit:chunk-text[116,121] enter:attention-sequence[121,122] exit:attention-sequence[121,122] exit:emphasis[115,122] enter:data[122,124] exit:data[122,124] enter:html-text[124,130] exit:html-text[124,130] exit:chunk-text[115,130] exit:paragraph[115,131] enter:html-flow[131,150] exit:html-flow[131,150] enter:line-ending-blank[150,151] exit:line-ending-blank[150,151] enter:html-flow[151,182] exit:html-flow[151,182] enter:line-ending-blank[182,183] exit:line-ending-blank[182,183] enter:paragraph[183,196] enter:chunk-text[183,195] enter:emphasis[183,190] enter:attention-sequence[183,184] exit:attention-sequence[183,184] enter:chunk-text[184,189] enter:data[184,189] exit:data[184,189] exit:chunk-text[184,189] enter:attention-sequence[189,190] exit:attention-sequence[189,190] exit:emphasis[183,190] enter:data[190,195] exit:data[190,195] exit:chunk-text[183,195] exit:paragraph[183,196] enter:html-flow[196,215] exit:html-flow[196,215] end=215
```

## parses: tree

```
Root[0,215]
  children[0]: Html[0,80] value="<!-- https://github.com/prettier/prettier/pull/18467#discussion_r2614298105 -->\n"
  children[1]: Html[81,114] value="<table><tr><td>\n<pre>\n**Hello**,\n"
  children[2]: Paragraph[115,131]
    children[0]: Emphasis[115,122] underscore
      children: Text[116,121] value="world"
    children[1]: Text[122,123] value="."
    children[2]: Text[123,124] value="\n"
    children[3]: Html[124,130] value="</pre>"
  children[3]: Html[131,150] value="</td></tr></table>\n"
  children[4]: Html[151,182] value="<table><tr><td>\npre\n**Hello**,\n"
  children[5]: Paragraph[183,196]
    children[0]: Emphasis[183,190] underscore
      children: Text[184,189] value="world"
    children[1]: Text[190,191] value="."
    children[2]: Text[191,192] value="\n"
    children[3]: Text[192,195] value="pre"
  children[6]: Html[196,215] value="</td></tr></table>\n"
```

## prints {"mode":"beautify"}: code

```
<!-- https://github.com/prettier/prettier/pull/18467#discussion_r2614298105 -->

<table><tr><td>
<pre>
**Hello**,

_world_.
</pre>

</td></tr></table>

<table><tr><td>
pre
**Hello**,

_world_.
pre

</td></tr></table>

```

## prints {"mode":"copy"}: code

```
<!-- https://github.com/prettier/prettier/pull/18467#discussion_r2614298105 -->

<table><tr><td>
<pre>
**Hello**,

_world_.
</pre>
</td></tr></table>

<table><tr><td>
pre
**Hello**,

_world_.
pre
</td></tr></table>

```
