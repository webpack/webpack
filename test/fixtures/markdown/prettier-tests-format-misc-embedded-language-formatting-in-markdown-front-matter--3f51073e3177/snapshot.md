## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:data[0,26] exit:data[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,106] enter:chunk-text[28,105] enter:data[28,105] exit:data[28,105] exit:chunk-text[28,105] exit:paragraph[28,106] end=106
```

## parses: tree

```
Root[0,106]
  children[0]: Paragraph[0,27]
    children: Text[0,26] value="---json\n{\n    \"a\": 1 }\n..."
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
