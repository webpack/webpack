## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,14] enter:chunk-text[7,13] enter:data[7,13] exit:data[7,13] exit:chunk-text[7,13] exit:paragraph[7,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="first"
  children[1]: Paragraph[7,14]
    children: Text[7,13] value="second"
```

## prints {"mode":"beautify"}: code

```
first

second
```

## prints {"mode":"beautify","visit":{"types":["Root","Text"],"fields":["value"],"exit":false,"at":[{"type":"Root","do":"insert","args":[{"Field":"children"},{"node":"child:0"}]}]}}: code

```
second

first
```

## prints {"mode":"beautify","visit":{"types":["Root","Text"],"fields":["value"],"exit":false,"at":[{"type":"Root","do":"insert","args":[{"Field":"children"},{"node":"child:0"}]}]}}: visits

```
Root[0,14] value="" !insert
Text[7,13] value="second"
Text[0,5] value="first"
```

## prints {"mode":"beautify","visit":{"types":["Root","Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"first","do":"replaceWith","args":[{"node":"parent"}]}]}}: visits

```
Root[0,14] value=""
Text[0,5] value="first" !replaceWith: markdown syntax: a Paragraph cannot be put inside itself
Text[7,13] value="second"
```

## prints {"mode":"copy"}: code

```
first

second

```
