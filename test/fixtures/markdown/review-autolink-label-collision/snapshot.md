## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:autolink[0,25] enter:autolink-protocol[1,24] exit:autolink-protocol[1,24] exit:autolink[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] end=26
```

## parses: tree

```
Root[0,26]
  children: Paragraph[0,26]
    children: Link[0,25] autolink url[1,24]
      children: Text[1,24] value="https://example.com/*a*"
```

## prints {"mode":"beautify"}: code

```
<https://example.com/*a*>
```

## prints {"mode":"beautify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: code

```
[https://example.com/*a*](https://example.com/*a*)
```

## prints {"mode":"beautify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: visits

```
Link[0,25]
Text[1,24] !replaceWith
Text[27,47]
Emphasis[47,50]
Text[48,49]
```

## prints {"mode":"beautify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]},{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: code

```
[https://example.com/*a*](/next)
```

## prints {"mode":"beautify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]},{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: visits

```
Link[0,25] !setText
Text[1,24] !replaceWith
Text[33,53]
Emphasis[53,56]
Text[54,55]
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
[https://example.com/\*a\*](/next)
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,25] !setText
```

## prints {"mode":"minify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: code

```
[https://example.com/*a*](https://example.com/*a*)
```

## prints {"mode":"minify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: visits

```
Link[0,25]
Text[1,24] !replaceWith
Text[27,47]
Emphasis[47,50]
Text[48,49]
```

## prints {"mode":"minify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]},{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: code

```
[https://example.com/*a*](/next)
```

## prints {"mode":"minify","visit":{"types":["Link","Text","Emphasis"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]},{"type":"Text","do":"replaceWith","args":["https://example.com/*a*"]}]}}: visits

```
Link[0,25] !setText
Text[1,24] !replaceWith
Text[33,53]
Emphasis[53,56]
Text[54,55]
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
[https://example.com/\*a\*](/next)
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,25] !setText
```

## prints {"mode":"copy"}: code

```
<https://example.com/*a*>

```
