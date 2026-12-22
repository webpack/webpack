## tokenizes: tokens

```
enter:paragraph[0,75] enter:chunk-text[0,74] enter:data[0,74] exit:data[0,74] exit:chunk-text[0,74] exit:paragraph[0,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,151] enter:chunk-text[76,150] enter:data[76,80] exit:data[76,80] enter:html-text[80,150] exit:html-text[80,150] exit:chunk-text[76,150] exit:paragraph[76,151] end=151
```

## parses: tree

```
Root[0,151]
  children[0]: Paragraph[0,75]
    children: Text[0,74] value="foo <!--- xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ->"
  children[1]: Paragraph[76,151]
    children[0]: Text[76,80] value="foo "
    children[1]: Html[80,150] value="<!------------------------------------------------------------------->"
```

## prints {"mode":"beautify"}: code

```
foo <!--- xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ->

foo <!------------------------------------------------------------------->

```
