## tokenizes: tokens

```
enter:atx-heading[0,9] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,8] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] exit:atx-heading-text[2,8] exit:atx-heading[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,15] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] exit:paragraph[10,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Heading[0,9] value=1
    children: Text[2,8] value="remove"
  children[1]: Paragraph[10,15]
    children: Text[10,14] value="body"
```

## prints {"mode":"beautify"}: code

```
# remove

body
```

## prints {"mode":"beautify","visit":{"types":["Heading","Paragraph"],"exit":false,"at":[{"type":"Heading","do":"remove"},{"type":"Paragraph","source":"body","do":"insert","args":["before","# before"]},{"type":"Paragraph","source":"body","do":"insert","args":["after","after"]},{"type":"Paragraph","source":"body","do":"insert","args":[{"Field":"children"}," **end**"]}]}}: code

```
# before

body **end**

after
```

## prints {"mode":"beautify","visit":{"types":["Heading","Paragraph"],"exit":false,"at":[{"type":"Heading","do":"remove"},{"type":"Paragraph","source":"body","do":"insert","args":["before","# before"]},{"type":"Paragraph","source":"body","do":"insert","args":["after","after"]},{"type":"Paragraph","source":"body","do":"insert","args":[{"Field":"children"}," **end**"]}]}}: visits

```
Heading[0,9] !remove
Paragraph[10,15] !insert !insert !insert
Heading[16,24]
Paragraph[25,30]
```

## prints {"mode":"copy"}: code

```
# remove

body

```
