## tokenizes: tokens

```
enter:block-quote[0,77] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,36] enter:data[2,4] exit:data[2,4] enter:link[4,25] enter:label-link[4,9] enter:label-marker[4,5] exit:label-marker[4,5] enter:label-text[5,8] enter:chunk-text[5,8] enter:data[5,8] exit:data[5,8] exit:chunk-text[5,8] exit:label-text[5,8] enter:label-marker[8,9] exit:label-marker[8,9] exit:label-link[4,9] enter:resource[9,25] enter:resource-destination[10,16] exit:resource-destination[10,16] enter:resource-title[18,23] exit:resource-title[18,23] exit:resource[9,25] exit:link[4,25] enter:data[25,28] exit:data[25,28] enter:code-text[28,34] enter:code-text-sequence[28,29] exit:code-text-sequence[28,29] enter:code-text-data[29,33] exit:code-text-data[29,33] enter:code-text-sequence[33,34] exit:code-text-sequence[33,34] exit:code-text[28,34] enter:data[34,36] exit:data[34,36] exit:chunk-text[2,36] enter:block-quote-prefix[38,40] exit:block-quote-prefix[38,40] enter:chunk-text[40,49] enter:data[40,49] exit:data[40,49] exit:chunk-text[40,49] enter:block-quote-prefix[51,53] exit:block-quote-prefix[51,53] enter:chunk-text[53,75] enter:data[53,55] exit:data[53,55] enter:link[55,69] enter:label-link[55,60] enter:label-marker[55,56] exit:label-marker[55,56] enter:label-text[56,59] enter:chunk-text[56,59] enter:data[56,59] exit:data[56,59] exit:chunk-text[56,59] exit:label-text[56,59] enter:label-marker[59,60] exit:label-marker[59,60] exit:label-link[55,60] enter:resource[60,69] enter:resource-destination[61,68] exit:resource-destination[61,68] exit:resource[60,69] exit:link[55,69] enter:data[69,75] exit:data[69,75] exit:chunk-text[53,75] exit:block-quote[0,77] end=77
```

## parses: tree

```
Root[0,77]
  children: Blockquote[0,77]
    children: Paragraph[2,77]
      children[0]: Text[2,4] value="| "
      children[1]: Link[4,25] url[10,16] title[18,23]
        children: Text[5,8] value="one"
      children[2]: Text[25,28] value=" | "
      children[3]: InlineCode[28,34] value="a\\|b"
      children[4]: Text[34,36] value=" |"
      children[5]: Text[36,38] value="\n"
      children[6]: Text[40,49] value="| - | - |"
      children[7]: Text[49,51] value="\n"
      children[8]: Text[53,55] value="| "
      children[9]: Link[55,69] url[61,68]
        children: Text[56,59] value="two"
      children[10]: Text[69,75] value=" | x |"
```

## prints {"mode":"beautify"}: code

```
> | [one](/first "title") | `a\\|b` |\r
> | - | - |\r
> | [two](/second) | x |
```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["Link","InlineCode"],"fields":["source"],"exit":false,"at":[{"type":"Link","do":"replaceText","args":["[changed](/next)"]}]}}: code

```
> | [changed](/next) | `a\\|b` |\r
> | - | - |\r
> | [changed](/next) | x |\r

```

## prints {"mode":"copy","dialect":"gfm","visit":{"types":["Link","InlineCode"],"fields":["source"],"exit":false,"at":[{"type":"Link","do":"replaceText","args":["[changed](/next)"]}]}}: visits

```
Link[4,25] source="[one](/first \"title\")" !replaceText
InlineCode[28,34] source="`a\\|b`"
Link[55,69] source="[two](/second)" !replaceText
```

## prints {"mode":"copy"}: code

```
> | [one](/first "title") | `a\\|b` |\r
> | - | - |\r
> | [two](/second) | x |\r

```
