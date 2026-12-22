## tokenizes: tokens

```
enter:paragraph[0,59] enter:chunk-text[0,58] enter:data[0,39] exit:data[0,39] enter:data[39,44] exit:data[39,44] enter:data[44,47] exit:data[44,47] enter:data[47,51] exit:data[47,51] enter:data[51,54] exit:data[51,54] enter:data[54,58] exit:data[54,58] exit:chunk-text[0,58] exit:paragraph[0,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,91] enter:chunk-text[60,90] enter:data[60,72] exit:data[60,72] enter:data[72,77] exit:data[72,77] enter:data[77,80] exit:data[77,80] enter:data[80,84] exit:data[80,84] enter:data[84,87] exit:data[84,87] enter:data[87,90] exit:data[87,90] exit:chunk-text[60,90] exit:paragraph[60,91] enter:line-ending-blank[91,92] exit:line-ending-blank[91,92] enter:paragraph[92,113] enter:chunk-text[92,112] enter:data[92,99] exit:data[92,99] enter:data[99,106] exit:data[99,106] enter:data[106,112] exit:data[106,112] exit:chunk-text[92,112] exit:paragraph[92,113] end=113
```

## parses: tree

```
Root[0,113]
  children[0]: Paragraph[0,59]
    children: Text[0,58] value="Not references, as they’re not defined [a], [b][], [c][d]."
  children[1]: Paragraph[60,91]
    children[0]: Text[60,72] value="References! "
    children[1]: LinkReference[72,75] name="e" value="e"
      children: Text[73,74] value="e"
    children[2]: Text[75,77] value=", "
    children[3]: LinkReference[77,82] name="f" value="f"
      children: Text[78,79] value="f"
    children[4]: Text[82,84] value=", "
    children[5]: LinkReference[84,90] name="h" value="h"
      children: Text[85,86] value="g"
  children[2]: Definition[92,99] name="e" value="e" url[97,98]
  children[3]: Definition[99,106] name="f" value="f" url[104,105]
  children[4]: Definition[106,113] name="h" value="h" url[111,112]
```

## prints {"mode":"beautify"}: code

```
Not references, as they’re not defined [a], [b][], [c][d].

References! [e], [f][], [g][h]

[e]: x

[f]: y

[h]: z
```

## prints {"mode":"copy"}: code

```
Not references, as they’re not defined [a], [b][], [c][d].

References! [e], [f][], [g][h]

[e]: x
[f]: y
[h]: z

```
