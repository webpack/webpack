## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,1] exit:data[0,1] enter:data[1,11] exit:data[1,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,25] enter:chunk-text[13,24] enter:data[13,14] exit:data[13,14] enter:data[14,24] exit:data[14,24] exit:chunk-text[13,24] exit:paragraph[13,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,38] enter:chunk-text[26,37] enter:data[26,27] exit:data[26,27] enter:data[27,37] exit:data[27,37] exit:chunk-text[26,37] exit:paragraph[26,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,51] enter:chunk-text[39,50] enter:data[39,40] exit:data[39,40] enter:data[40,50] exit:data[40,50] exit:chunk-text[39,50] exit:paragraph[39,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,79] enter:chunk-text[52,78] enter:data[52,53] exit:data[52,53] enter:data[53,78] exit:data[53,78] exit:chunk-text[52,78] exit:paragraph[52,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,97] enter:chunk-text[80,96] enter:data[80,81] exit:data[80,81] enter:data[81,96] exit:data[81,96] exit:chunk-text[80,96] exit:paragraph[80,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,127] enter:chunk-text[98,126] enter:data[98,99] exit:data[98,99] enter:data[99,126] exit:data[99,126] exit:chunk-text[98,126] exit:paragraph[98,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,153] enter:chunk-text[128,152] enter:data[128,152] exit:data[128,152] exit:chunk-text[128,152] exit:paragraph[128,153] end=153
```

## parses: tree

```
Root[0,153]
  children[0]: Paragraph[0,12]
    children: Text[0,11] value="[[Foo:Bar]]"
  children[1]: Paragraph[13,25]
    children: Text[13,24] value="[[Foo:Foo]]"
  children[2]: Paragraph[26,38]
    children: Text[26,37] value="[[Foo|Bar]]"
  children[3]: Paragraph[39,51]
    children: Text[39,50] value="[[Foo|Foo]]"
  children[4]: Paragraph[52,79]
    children: Text[52,78] value="[[slug|Label: with colon]]"
  children[5]: Paragraph[80,97]
    children: Text[80,96] value="[[slug|A: B: C]]"
  children[6]: Paragraph[98,127]
    children: Text[98,126] value="[[slug|Label with no colon]]"
  children[7]: Paragraph[128,153]
    children: Text[128,152] value="[text|Label: with colon]"
```

## prints {"mode":"beautify"}: code

```
[[Foo:Bar]]

[[Foo:Foo]]

[[Foo|Bar]]

[[Foo|Foo]]

[[slug|Label: with colon]]

[[slug|A: B: C]]

[[slug|Label with no colon]]

[text|Label: with colon]
```

## prints {"mode":"copy"}: code

```
[[Foo:Bar]]

[[Foo:Foo]]

[[Foo|Bar]]

[[Foo|Foo]]

[[slug|Label: with colon]]

[[slug|A: B: C]]

[[slug|Label with no colon]]

[text|Label: with colon]

```
