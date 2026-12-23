## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,28] enter:chunk-text[1,27] enter:data[1,13] exit:data[1,13] enter:data[13,27] exit:data[13,27] exit:chunk-text[1,27] exit:paragraph[1,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,52] enter:chunk-text[29,51] enter:data[29,51] exit:data[29,51] exit:chunk-text[29,51] exit:paragraph[29,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,84] enter:chunk-text[55,83] enter:data[55,70] exit:data[55,70] enter:data[70,83] exit:data[70,83] exit:chunk-text[55,83] exit:paragraph[55,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,140] enter:chunk-text[85,139] enter:data[85,100] exit:data[85,100] enter:data[100,139] exit:data[100,139] exit:chunk-text[85,139] exit:paragraph[85,140] enter:line-ending-blank[140,141] exit:line-ending-blank[140,141] enter:paragraph[141,160] enter:chunk-text[141,159] enter:data[141,159] exit:data[141,159] exit:chunk-text[141,159] exit:paragraph[141,160] enter:line-ending-blank[160,161] exit:line-ending-blank[160,161] enter:line-ending-blank[161,162] exit:line-ending-blank[161,162] enter:paragraph[162,192] enter:chunk-text[162,191] enter:data[162,169] exit:data[162,169] enter:data[169,184] exit:data[169,184] enter:data[184,191] exit:data[184,191] exit:chunk-text[162,191] exit:paragraph[162,192] enter:line-ending-blank[192,193] exit:line-ending-blank[192,193] enter:paragraph[193,237] enter:chunk-text[193,236] enter:data[193,207] exit:data[193,207] enter:data[207,221] exit:data[207,221] enter:data[221,236] exit:data[221,236] exit:chunk-text[193,236] exit:paragraph[193,237] end=237
```

## parses: tree

```
Root[0,237]
  children[0]: Paragraph[1,28]
    children[0]: Text[1,13] value="This is the "
    children[1]: LinkReference[13,26] name="simple case" value="simple case"
      children: Text[14,25] value="simple case"
    children[2]: Text[26,27] value="."
  children[1]: Definition[29,52] name="simple case" value="simple case" url[44,51]
  children[2]: Paragraph[55,84]
    children[0]: Text[55,70] value="This one has a "
    children[1]: LinkReference[70,82] name="line break" value="line\nbreak"
      children[0]: Text[71,75] value="line"
      children[1]: Text[75,76] value="\n"
      children[2]: Text[76,81] value="break"
    children[2]: Text[82,83] value="."
  children[3]: Paragraph[85,140]
    children[0]: Text[85,100] value="This one has a "
    children[1]: LinkReference[100,113] name="line break" value="line \nbreak"
      children[0]: Text[101,105] value="line"
      children[1]: Text[106,107] value="\n"
      children[2]: Text[107,112] value="break"
    children[2]: Text[113,139] value=" with a line-ending space."
  children[4]: Definition[141,160] name="line break" value="line break" url[155,159]
  children[5]: Paragraph[162,192]
    children[0]: LinkReference[162,168] name="this" value="this"
      children: Text[163,167] value="this"
    children[1]: Text[168,169] value=" "
    children[2]: LinkReference[169,175] name="that" value="that"
      children: Text[170,174] value="that"
    children[3]: Text[175,184] value=" and the "
    children[4]: LinkReference[184,191] name="other" value="other"
      children: Text[185,190] value="other"
  children[6]: Definition[193,207] name="this" value="this" url[201,206]
  children[7]: Definition[207,221] name="that" value="that" url[215,220]
  children[8]: Definition[221,237] name="other" value="other" url[230,236]
```

## prints {"mode":"beautify"}: code

```
This is the [simple case].

[simple case]: /simple

This one has a [line
break].

This one has a [line
break][line 
break] with a line-ending space.

[line break]: /foo

[this] [that] and the [other]

[this]: /this

[that]: /that

[other]: /other
```

## prints {"mode":"copy"}: code

```

This is the [simple case].

[simple case]: /simple



This one has a [line
break].

This one has a [line 
break] with a line-ending space.

[line break]: /foo


[this] [that] and the [other]

[this]: /this
[that]: /that
[other]: /other

```
