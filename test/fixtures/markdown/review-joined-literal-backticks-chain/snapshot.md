## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] enter:data[5,7] exit:data[5,7] enter:data[7,12] exit:data[7,12] enter:data[12,14] exit:data[12,14] enter:data[14,15] exit:data[14,15] enter:emphasis[15,18] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[15,18] enter:data[18,20] exit:data[18,20] enter:emphasis[20,23] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] enter:attention-sequence[22,23] exit:attention-sequence[22,23] exit:emphasis[20,23] enter:data[23,26] exit:data[23,26] enter:data[26,27] exit:data[26,27] enter:code-text[27,42] enter:code-text-sequence[27,34] exit:code-text-sequence[27,34] enter:code-text-data[34,35] exit:code-text-data[34,35] enter:code-text-sequence[35,42] exit:code-text-sequence[35,42] exit:code-text[27,42] exit:chunk-text[0,42] exit:paragraph[0,43] end=43
```

## parses: tree

``````
Root[0,43]
  children: Paragraph[0,43]
    children[0]: Text[0,1] value="q"
    children[1]: Text[1,5] value="````"
    children[2]: Text[5,7] value=" r"
    children[3]: Text[7,12] value="`````"
    children[4]: Text[12,14] value=" a"
    children[5]: Text[14,15] value="`"
    children[6]: Emphasis[15,18]
      children: Text[16,17] value="x"
    children[7]: Text[18,20] value="``"
    children[8]: Emphasis[20,23]
      children: Text[21,22] value="x"
    children[9]: Text[23,26] value="```"
    children[10]: Text[26,27] value=" "
    children[11]: InlineCode[27,42] value="y"
``````

## prints {"mode":"beautify"}: code

```````
q```` r````` a`*x*``*x*``` ``````y``````
```````

## prints {"mode":"beautify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: code

````````
q```` r````` a`````` ```````y```````
````````

## prints {"mode":"beautify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: visits

```
Emphasis[15,18] !remove
Emphasis[20,23] !remove
```

## prints {"mode":"minify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: code

````````
q```` r````` a`````` ```````y```````
````````

## prints {"mode":"minify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: visits

```
Emphasis[15,18] !remove
Emphasis[20,23] !remove
```

## prints {"mode":"copy","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"replaceText","args":[""]}]}}: code

````````
q```` r````` a`````` ```````y```````

````````

## prints {"mode":"copy","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"replaceText","args":[""]}]}}: visits

```
Emphasis[15,18] !replaceText
Emphasis[20,23] !replaceText
```

## prints {"mode":"copy"}: code

````````
q```` r````` a`*x*``*x*``` ```````y```````

````````
