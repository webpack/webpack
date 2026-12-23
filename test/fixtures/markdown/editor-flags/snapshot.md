## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:atx-heading-text[2,7] exit:atx-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,13] enter:chunk-text[9,12] enter:emphasis[9,12] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[9,12] exit:chunk-text[9,12] exit:paragraph[9,13] end=13
```

## parses: tree

```
Root[0,13]
  children[0]: Heading[0,8] value=1
    children: Text[2,7] value="title"
  children[1]: Paragraph[9,13]
    children: Emphasis[9,12]
      children: Text[10,11] value="x"
```

## prints {"mode":"beautify"}: code

```
# title

*x*
```

## prints {"mode":"beautify","visit":{"types":["Heading","Emphasis","Text"],"exit":false,"at":[{"type":"Emphasis","do":"setFlag","args":[{"Flag":"underscore"},true]},{"type":"Emphasis","do":"setFlag","args":[{"Flag":"underscore"},false]},{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]},{"type":"Text","do":"setFlag","args":[{"Flag":"task"},true]}]}}: code

```
title
===

*x*
```

## prints {"mode":"beautify","visit":{"types":["Heading","Emphasis","Text"],"exit":false,"at":[{"type":"Emphasis","do":"setFlag","args":[{"Flag":"underscore"},true]},{"type":"Emphasis","do":"setFlag","args":[{"Flag":"underscore"},false]},{"type":"Heading","do":"setFlag","args":[{"Flag":"setext"},true]},{"type":"Text","do":"setFlag","args":[{"Flag":"task"},true]}]}}: visits

```
Heading[0,8] !setFlag
Text[2,7] !setFlag: markdown syntax: this flag follows from syntax; replace the node instead
Emphasis[9,12] !setFlag !setFlag
Text[10,11] !setFlag: markdown syntax: this flag follows from syntax; replace the node instead
```

## prints {"mode":"copy"}: code

```
# title

*x*

```
