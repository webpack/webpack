## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: Text[0,5] value="first"
```

## prints {"mode":"beautify"}: code

```
first
```

## prints {"mode":"beautify","visit":{"types":["Paragraph","Text"],"fields":["value","parent"],"exit":false,"at":[{"type":"Paragraph","on":"exit","do":"insert","args":[{"Field":"children"}," **tail**"]}]}}: code

```
first **tail**
```

## prints {"mode":"beautify","visit":{"types":["Paragraph","Text"],"fields":["value","parent"],"exit":false,"at":[{"type":"Paragraph","on":"exit","do":"insert","args":[{"Field":"children"}," **tail**"]}]}}: visits

```
Paragraph[0,6] value="" parent="Root"
Text[0,5] value="first" parent="Paragraph"
/Paragraph !insert
Text[7,8] value=" " parent="Paragraph"
Text[10,14] value="tail" parent="Strong"
```

## prints {"mode":"beautify","visit":{"types":["Paragraph","Text"],"fields":["value"],"exit":false,"at":[{"type":"Paragraph","do":"insert","args":[{"Field":"children"}," **tail**"]},{"type":"Paragraph","do":"skipChildren"}]}}: code

```
first **tail**
```

## prints {"mode":"beautify","visit":{"types":["Paragraph","Text"],"fields":["value"],"exit":false,"at":[{"type":"Paragraph","do":"insert","args":[{"Field":"children"}," **tail**"]},{"type":"Paragraph","do":"skipChildren"}]}}: visits

```
Paragraph[0,6] value="" !insert !skipChildren
```

## prints {"visit":{"types":["Paragraph","Text"],"fields":["value"],"exit":false,"at":[{"type":"Paragraph","do":"insert","args":[{"Field":"children"}," **tail**"]},{"type":"Paragraph","do":"skipChildren"}]}}: visits

```
Paragraph[0,6] value="" !insert !skipChildren
```

## prints {"mode":"copy"}: code

```
first

```
