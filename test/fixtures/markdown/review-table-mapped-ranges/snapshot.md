## tokenizes: tokens

```
enter:block-quote[0,80] enter:block-quote-prefix[1,3] exit:block-quote-prefix[1,3] enter:chunk-text[3,37] enter:data[3,5] exit:data[3,5] enter:link[5,26] enter:label-link[5,10] enter:label-marker[5,6] exit:label-marker[5,6] enter:label-text[6,9] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:label-text[6,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[5,10] enter:resource[10,26] enter:resource-destination[11,17] exit:resource-destination[11,17] enter:resource-title[19,24] exit:resource-title[19,24] exit:resource[10,26] exit:link[5,26] enter:data[26,29] exit:data[26,29] enter:code-text[29,35] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] enter:code-text-data[30,34] exit:code-text-data[30,34] enter:code-text-sequence[34,35] exit:code-text-sequence[34,35] exit:code-text[29,35] enter:data[35,37] exit:data[35,37] exit:chunk-text[3,37] enter:block-quote-prefix[40,42] exit:block-quote-prefix[40,42] enter:chunk-text[42,51] enter:data[42,51] exit:data[42,51] exit:chunk-text[42,51] enter:block-quote-prefix[54,56] exit:block-quote-prefix[54,56] enter:chunk-text[56,78] enter:data[56,58] exit:data[56,58] enter:link[58,72] enter:label-link[58,63] enter:label-marker[58,59] exit:label-marker[58,59] enter:label-text[59,62] enter:chunk-text[59,62] enter:data[59,62] exit:data[59,62] exit:chunk-text[59,62] exit:label-text[59,62] enter:label-marker[62,63] exit:label-marker[62,63] exit:label-link[58,63] enter:resource[63,72] enter:resource-destination[64,71] exit:resource-destination[64,71] exit:resource[63,72] exit:link[58,72] enter:data[72,78] exit:data[72,78] exit:chunk-text[56,78] exit:block-quote[0,80] end=80
```

## parses: tree

```
Root[0,80]
  children: Blockquote[0,80]
    children: Paragraph[2,80]
      children[0]: Text[3,5] value="| "
      children[1]: Link[5,26] url[11,17] title[19,24]
        children: Text[6,9] value="one"
      children[2]: Text[26,29] value=" | "
      children[3]: InlineCode[29,35] value="a\\|b"
      children[4]: Text[35,37] value=" |"
      children[5]: Text[37,39] value="\n"
      children[6]: Text[42,51] value="| - | - |"
      children[7]: Text[51,53] value="\n"
      children[8]: Text[56,58] value="| "
      children[9]: Link[58,72] url[64,71]
        children: Text[59,62] value="two"
      children[10]: Text[72,78] value=" | x |"
```

## prints {"mode":"beautify"}: code

```
> | [one](/first "title") | `a\\|b` |\r
> | - | - |\r
> | [two](/second) | x |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | [one](/first "title") | `a\|b` |
> | --- | --- |
> | [two](/second) | x |
```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["Link","InlineCode"],"fields":["source"],"exit":false,"at":[{"type":"Link","do":"replaceText","args":["[changed](/next)"]}]}}: code

```
 >	| [changed](/next) | `a\\|b` |\r
 >	| - | - |\r
 >	| [changed](/next) | x |\r

```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["Link","InlineCode"],"fields":["source"],"exit":false,"at":[{"type":"Link","do":"replaceText","args":["[changed](/next)"]}]}}: visits

```
Link[5,26] source="[one](/first \"title\")" !replaceText
InlineCode[29,35] source="`a\\|b`"
Link[58,72] source="[two](/second)" !replaceText
```

## prints {"mode":"copy"}: code

```
 >	| [one](/first "title") | `a\\|b` |\r
 >	| - | - |\r
 >	| [two](/second) | x |\r

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,80]
  children: Blockquote[0,80]
    children: Table[2,80] value=","
      children[0]: TableRow[2,39]
        children[0]: TableCell[5,26]
          children: Link[5,26] url[11,17] title[19,24]
            children: Text[6,9] value="one"
        children[1]: TableCell[29,35]
          children: InlineCode[29,35] value="a|b"
      children[1]: TableRow[55,80]
        children[0]: TableCell[58,72]
          children: Link[58,72] url[64,71]
            children: Text[59,62] value="two"
        children[1]: TableCell[75,76]
          children: Text[75,76] value="x"
```
