## tokenizes: tokens

```
enter:block-quote[0,332] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,150] enter:data[2,15] exit:data[2,15] enter:code-text[15,28] enter:code-text-sequence[15,16] exit:code-text-sequence[15,16] enter:code-text-data[16,27] exit:code-text-data[16,27] enter:code-text-sequence[27,28] exit:code-text-sequence[27,28] exit:code-text[15,28] enter:data[28,30] exit:data[28,30] enter:code-text[30,50] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,49] exit:code-text-data[31,49] enter:code-text-sequence[49,50] exit:code-text-sequence[49,50] exit:code-text[30,50] enter:data[50,52] exit:data[50,52] enter:code-text[52,71] enter:code-text-sequence[52,53] exit:code-text-sequence[52,53] enter:code-text-data[53,70] exit:code-text-data[53,70] enter:code-text-sequence[70,71] exit:code-text-sequence[70,71] exit:code-text[52,71] enter:data[71,77] exit:data[71,77] enter:code-text[77,99] enter:code-text-sequence[77,78] exit:code-text-sequence[77,78] enter:code-text-data[78,98] exit:code-text-data[78,98] enter:code-text-sequence[98,99] exit:code-text-sequence[98,99] exit:code-text[77,99] enter:data[99,150] exit:data[99,150] exit:chunk-text[2,150] enter:block-quote-prefix[151,152] exit:block-quote-prefix[151,152] enter:chunk-text[152,159] enter:data[152,155] exit:data[152,155] enter:data[155,159] exit:data[155,159] exit:chunk-text[152,159] enter:block-quote-prefix[160,161] exit:block-quote-prefix[160,161] enter:chunk-text[161,162] enter:data[161,162] exit:data[161,162] exit:chunk-text[161,162] enter:block-quote-prefix[163,165] exit:block-quote-prefix[163,165] enter:chunk-text[165,178] enter:data[165,177] exit:data[165,177] enter:data[177,178] exit:data[177,178] exit:chunk-text[165,178] enter:block-quote-prefix[179,181] exit:block-quote-prefix[179,181] enter:chunk-text[181,198] enter:data[181,198] exit:data[181,198] exit:chunk-text[181,198] enter:block-quote-prefix[199,201] exit:block-quote-prefix[199,201] enter:chunk-text[201,225] enter:data[201,225] exit:data[201,225] exit:chunk-text[201,225] enter:block-quote-prefix[226,228] exit:block-quote-prefix[226,228] enter:chunk-text[228,251] enter:data[228,251] exit:data[228,251] exit:chunk-text[228,251] enter:block-quote-prefix[252,254] exit:block-quote-prefix[252,254] enter:chunk-text[254,279] enter:data[254,279] exit:data[254,279] exit:chunk-text[254,279] enter:block-quote-prefix[280,282] exit:block-quote-prefix[280,282] enter:chunk-text[282,285] enter:data[282,285] exit:data[282,285] exit:chunk-text[282,285] enter:block-quote-prefix[286,288] exit:block-quote-prefix[286,288] enter:chunk-text[288,297] enter:data[288,297] exit:data[288,297] exit:chunk-text[288,297] enter:block-quote-prefix[298,300] exit:block-quote-prefix[298,300] enter:chunk-text[300,318] enter:data[300,318] exit:data[300,318] exit:chunk-text[300,318] enter:block-quote-prefix[319,321] exit:block-quote-prefix[319,321] enter:chunk-text[321,323] enter:data[321,323] exit:data[321,323] exit:chunk-text[321,323] enter:block-quote-prefix[324,325] exit:block-quote-prefix[324,325] enter:chunk-text[325,326] enter:data[325,326] exit:data[325,326] exit:chunk-text[325,326] enter:block-quote-prefix[327,328] exit:block-quote-prefix[327,328] enter:chunk-text[328,331] enter:data[328,331] exit:data[328,331] exit:chunk-text[328,331] exit:block-quote[0,332] end=332
```

## parses: tree

```
Root[0,332]
  children: Blockquote[0,332]
    children[0]: Paragraph[2,151]
      children[0]: Text[2,15] value="NOTE: To use "
      children[1]: InlineCode[15,28] value="unobtrusive"
      children[2]: Text[28,30] value=", "
      children[3]: InlineCode[30,50] value="unobtrusive/import"
      children[4]: Text[50,52] value=", "
      children[5]: InlineCode[52,71] value="unobtrusive/react"
      children[6]: Text[71,77] value=", and "
      children[7]: InlineCode[77,99] value="unobtrusive/flowtype"
      children[8]: Text[99,150] value=" together, your eslint config would look like this:"
    children[1]: Code[152,332] name="json" value="{\n \"extends\": [\n   \"unobtrusive\",\n   \"unobtrusive/import\",\n   \"unobtrusive/react\",\n   \"unobtrusive/flowtype\"\n ],\n \"env\": {\n   \"browser\": true\n }\n}\n" lang[155,159]
```

## prints {"mode":"beautify"}: code

````
> NOTE: To use `unobtrusive`, `unobtrusive/import`, `unobtrusive/react`, and `unobtrusive/flowtype` together, your eslint config would look like this:
>
> ```json
> {
>  "extends": [
>    "unobtrusive",
>    "unobtrusive/import",
>    "unobtrusive/react",
>    "unobtrusive/flowtype"
>  ],
>  "env": {
>    "browser": true
>  }
> }
> ```
````

## prints {"mode":"copy"}: code

````
> NOTE: To use `unobtrusive`, `unobtrusive/import`, `unobtrusive/react`, and `unobtrusive/flowtype` together, your eslint config would look like this:
>```json
>{
>  "extends": [
>    "unobtrusive",
>    "unobtrusive/import",
>    "unobtrusive/react",
>    "unobtrusive/flowtype"
>  ],
>  "env": {
>    "browser": true
>  }
>}
>```

````
