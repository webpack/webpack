## tokenizes: tokens

```
enter:paragraph[0,62] enter:chunk-text[0,61] enter:data[0,39] exit:data[0,39] enter:data[39,40] exit:data[39,40] enter:data[40,45] exit:data[40,45] enter:data[45,46] exit:data[45,46] enter:data[46,49] exit:data[46,49] enter:data[49,53] exit:data[49,53] enter:data[53,54] exit:data[53,54] enter:data[54,57] exit:data[54,57] enter:data[57,61] exit:data[57,61] exit:chunk-text[0,61] exit:paragraph[0,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,97] enter:chunk-text[63,96] enter:data[63,75] exit:data[63,75] enter:data[75,76] exit:data[75,76] enter:data[76,81] exit:data[76,81] enter:data[81,82] exit:data[81,82] enter:data[82,85] exit:data[82,85] enter:data[85,89] exit:data[85,89] enter:data[89,90] exit:data[89,90] enter:data[90,93] exit:data[90,93] enter:data[93,96] exit:data[93,96] exit:chunk-text[63,96] exit:paragraph[63,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,119] enter:chunk-text[98,118] enter:data[98,105] exit:data[98,105] enter:data[105,112] exit:data[105,112] enter:data[112,118] exit:data[112,118] exit:chunk-text[98,118] exit:paragraph[98,119] end=119
```

## parses: tree

```
Root[0,119]
  children[0]: Paragraph[0,62]
    children: Text[0,61] value="Not references, as they’re not defined ![a], ![b][], ![c][d]."
  children[1]: Paragraph[63,97]
    children[0]: Text[63,75] value="References! "
    children[1]: ImageReference[75,79] name="e" value="e"
      children: Text[77,78] value="e"
    children[2]: Text[79,81] value=", "
    children[3]: ImageReference[81,87] name="f" value="f"
      children: Text[83,84] value="f"
    children[4]: Text[87,89] value=", "
    children[5]: ImageReference[89,96] name="h" value="h"
      children: Text[91,92] value="g"
  children[2]: Definition[98,105] name="e" value="e" url[103,104]
  children[3]: Definition[105,112] name="f" value="f" url[110,111]
  children[4]: Definition[112,119] name="h" value="h" url[117,118]
```

## prints {"mode":"beautify"}: code

```
Not references, as they’re not defined ![a], ![b][], ![c][d].

References! ![e], ![f][], ![g][h]

[e]: x

[f]: y

[h]: z
```

## prints {"mode":"copy"}: code

```
Not references, as they’re not defined ![a], ![b][], ![c][d].

References! ![e], ![f][], ![g][h]

[e]: x
[f]: y
[h]: z

```
