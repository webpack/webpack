## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,5] exit:data[0,5] enter:hard-break-escape[5,7] exit:hard-break-escape[5,7] enter:data[7,38] exit:data[7,38] exit:chunk-text[0,38] exit:paragraph[0,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,75] enter:chunk-text[40,74] enter:data[40,44] exit:data[40,44] enter:hard-break-escape[44,46] exit:hard-break-escape[44,46] enter:data[46,74] exit:data[46,74] exit:chunk-text[40,74] exit:paragraph[40,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,114] enter:chunk-text[76,113] enter:data[76,113] exit:data[76,113] exit:chunk-text[76,113] exit:paragraph[76,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,158] enter:chunk-text[115,157] enter:data[115,157] exit:data[115,157] exit:chunk-text[115,157] exit:paragraph[115,158] enter:line-ending-blank[158,159] exit:line-ending-blank[158,159] enter:paragraph[159,214] enter:chunk-text[159,213] enter:data[159,163] exit:data[159,163] enter:hard-break-escape[163,165] exit:hard-break-escape[163,165] enter:data[165,171] exit:data[165,171] enter:data[171,176] exit:data[171,176] enter:hard-break-escape[176,178] exit:hard-break-escape[176,178] enter:data[178,183] exit:data[178,183] enter:data[183,198] exit:data[183,198] enter:data[198,213] exit:data[198,213] exit:chunk-text[159,213] exit:paragraph[159,214] end=214
```

## parses: tree

```
Root[0,214]
  children[0]: Paragraph[0,39]
    children[0]: Text[0,5] value="[^foo"
    children[1]: Break[5,7]
    children[2]: Text[7,38] value="bar]: not a footnote definition"
  children[1]: Definition[40,75] name="baz\\ quux" value="baz\\\nquux" url[53,74]
  children[2]: Definition[76,114] name="first second" value="first\nsecond" url[92,113]
  children[3]: Paragraph[115,158]
    children[0]: Text[115,122] value="[^third"
    children[1]: Text[122,123] value="\n"
    children[2]: Text[123,157] value="fourth]: not a footnote definition"
  children[4]: Paragraph[159,214]
    children[0]: LinkReference[159,170] name="baz\\ quux" value="baz\\\nquux"
      children[0]: Text[160,163] value="baz"
      children[1]: Break[163,165]
      children[2]: Text[165,169] value="quux"
    children[1]: Text[170,171] value="\n"
    children[2]: Text[171,176] value="[^foo"
    children[3]: Break[176,178]
    children[4]: Text[178,182] value="bar]"
    children[5]: Text[182,183] value="\n"
    children[6]: LinkReference[183,197] name="first second" value="first\nsecond"
      children[0]: Text[184,189] value="first"
      children[1]: Text[189,190] value="\n"
      children[2]: Text[190,196] value="second"
    children[7]: Text[197,198] value="\n"
    children[8]: Text[198,205] value="[^third"
    children[9]: Text[205,206] value="\n"
    children[10]: Text[206,213] value="fourth]"
```

## prints {"mode":"beautify"}: code

```
[^foo\
bar]: not a footnote definition

[baz\
quux]: https://rust-lang.org

[first
second]: https://rust-lang.org

[^third
fourth]: not a footnote definition

[baz\
quux]
[^foo\
bar]
[first
second]
[^third
fourth]
```

## prints {"mode":"copy"}: code

```
[^foo\
bar]: not a footnote definition

[baz\
quux]: https://rust-lang.org

[first
second]: https://rust-lang.org

[^third
fourth]: not a footnote definition

[baz\
quux]
[^foo\
bar]
[first
second]
[^third
fourth]

```
