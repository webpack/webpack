## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:data[0,26] exit:data[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,106] enter:chunk-text[28,105] enter:data[28,105] exit:data[28,105] exit:chunk-text[28,105] exit:paragraph[28,106] end=106
```

## parses: tree

```
Root[0,106]
  children[0]: Paragraph[0,27]
    children[0]: Text[0,7] value="---json"
    children[1]: Text[7,8] value="\n"
    children[2]: Text[8,9] value="{"
    children[3]: Text[9,10] value="\n"
    children[4]: Text[14,22] value="\"a\": 1 }"
    children[5]: Text[22,23] value="\n"
    children[6]: Text[23,26] value="..."
  children[1]: Paragraph[28,106]
    children: Text[28,105] value="The above should be reformatted because it isn't parsed as json front matter."
```

## prints {"mode":"beautify"}: code

```
---json
{
"a": 1 }
...

The above should be reformatted because it isn't parsed as json front matter.
```

## prints {"mode":"copy"}: code

```
---json
{
    "a": 1 }
...

The above should be reformatted because it isn't parsed as json front matter.

```
