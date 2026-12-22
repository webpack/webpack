## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,48] exit:data[0,48] exit:chunk-text[0,48] exit:paragraph[0,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,83] enter:chunk-text[50,82] enter:data[50,82] exit:data[50,82] exit:chunk-text[50,82] exit:paragraph[50,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:atx-heading[85,131] enter:atx-heading-sequence[85,86] exit:atx-heading-sequence[85,86] enter:atx-heading-text[87,130] enter:chunk-text[87,130] enter:data[87,130] exit:data[87,130] exit:chunk-text[87,130] exit:atx-heading-text[87,130] exit:atx-heading[85,131] end=131
```

## parses: tree

```
Root[0,131]
  children[0]: Paragraph[0,49]
    children: Text[0,48] value="[^ipsum]: How much wood would a woodchuck chuck."
  children[1]: Paragraph[50,83]
    children: Text[50,82] value="If a woodchuck could chuck wood."
  children[2]: Heading[85,131] value=1
    children: Text[87,130] value="Forms of entertainment that aren't childish"
```

## prints {"mode":"beautify"}: code

```
[^ipsum]: How much wood would a woodchuck chuck.

If a woodchuck could chuck wood.

# Forms of entertainment that aren't childish
```

## prints {"mode":"copy"}: code

```
[^ipsum]: How much wood would a woodchuck chuck.

If a woodchuck could chuck wood.


# Forms of entertainment that aren't childish

```
