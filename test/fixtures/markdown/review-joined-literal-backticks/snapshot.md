## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:emphasis[2,5] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[2,5] enter:data[5,7] exit:data[5,7] enter:data[7,8] exit:data[7,8] enter:code-text[8,17] enter:code-text-sequence[8,12] exit:code-text-sequence[8,12] enter:code-text-data[12,13] exit:code-text-data[12,13] enter:code-text-sequence[13,17] exit:code-text-sequence[13,17] exit:code-text[8,17] exit:chunk-text[0,17] exit:paragraph[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Paragraph[0,18]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="`"
    children[2]: Emphasis[2,5]
      children: Text[3,4] value="x"
    children[3]: Text[5,7] value="``"
    children[4]: Text[7,8] value=" "
    children[5]: InlineCode[8,17] value="y"
```

## prints {"mode":"beautify"}: code

````
a`*x*`` ```y```
````

## prints {"mode":"beautify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: code

`````
a``` ````y````
`````

## prints {"mode":"beautify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: visits

```
Emphasis[2,5] !remove
```

## prints {"mode":"minify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: code

`````
a``` ````y````
`````

## prints {"mode":"minify","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"remove"}]}}: visits

```
Emphasis[2,5] !remove
```

## prints {"mode":"copy","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"replaceText","args":[""]}]}}: code

`````
a``` ````y````

`````

## prints {"mode":"copy","visit":{"types":["Emphasis"],"exit":false,"at":[{"type":"Emphasis","do":"replaceText","args":[""]}]}}: visits

```
Emphasis[2,5] !replaceText
```

## prints {"mode":"copy"}: code

`````
a`*x*`` ````y````

`````
