## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,12] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:paragraph[9,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="[x]: \u000ba"
  children[1]: Paragraph[9,12]
    children: Text[9,12] value="[x]"
```

## prints {"mode":"beautify"}: code

```
[x]: \u000ba

[x]
```
