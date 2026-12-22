## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:data[9,16] exit:data[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,37] enter:chunk-text[18,36] enter:data[18,36] exit:data[18,36] exit:chunk-text[18,36] exit:paragraph[18,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,83] enter:chunk-text[38,82] enter:data[38,82] exit:data[38,82] exit:chunk-text[38,82] exit:paragraph[38,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:paragraph[84,90] enter:chunk-text[84,89] enter:data[84,89] exit:data[84,89] exit:chunk-text[84,89] exit:paragraph[84,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:paragraph[91,97] enter:chunk-text[91,96] enter:data[91,96] exit:data[91,96] exit:chunk-text[91,96] exit:paragraph[91,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,104] enter:chunk-text[98,103] enter:data[98,103] exit:data[98,103] exit:chunk-text[98,103] exit:paragraph[98,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,111] enter:chunk-text[105,110] enter:data[105,110] exit:data[105,110] exit:chunk-text[105,110] exit:paragraph[105,111] enter:line-ending-blank[111,112] exit:line-ending-blank[111,112] enter:paragraph[112,143] enter:chunk-text[112,142] enter:data[112,142] exit:data[112,142] exit:chunk-text[112,142] exit:paragraph[112,143] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:paragraph[144,193] enter:chunk-text[144,192] enter:data[144,192] exit:data[144,192] exit:chunk-text[144,192] exit:paragraph[144,193] end=193
```

## parses: tree

```
Root[0,193]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="真~~（她~~"
  children[1]: Paragraph[9,17]
    children: Text[9,16] value="~~真，~~她"
  children[2]: Paragraph[18,37]
    children: Text[18,36] value="This~~is~~stricken"
  children[3]: Paragraph[38,83]
    children: Text[38,82] value="Here I strike out an exclamation point~~!~~."
  children[4]: Paragraph[84,90]
    children: Text[84,89] value="真~（她~"
  children[5]: Paragraph[91,97]
    children: Text[91,96] value="~真，~她"
  children[6]: Paragraph[98,104]
    children: Text[98,103] value="真_（她_"
  children[7]: Paragraph[105,111]
    children: Text[105,110] value="_真，_她"
  children[8]: Paragraph[112,143]
    children: Text[112,142] value="This~isn't~stricken, this ~is~"
  children[9]: Paragraph[144,193]
    children: Text[144,192] value="Here I don't strike out an exclamation point~!~."
```

## prints {"mode":"beautify"}: code

```
真~~（她~~

~~真，~~她

This~~is~~stricken

Here I strike out an exclamation point~~!~~.

真~（她~

~真，~她

真_（她_

_真，_她

This~isn't~stricken, this ~is~

Here I don't strike out an exclamation point~!~.
```

## prints {"mode":"copy"}: code

```
真~~（她~~

~~真，~~她

This~~is~~stricken

Here I strike out an exclamation point~~!~~.

真~（她~

~真，~她

真_（她_

_真，_她

This~isn't~stricken, this ~is~

Here I don't strike out an exclamation point~!~.

```
