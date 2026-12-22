## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:autolink[0,30] enter:autolink-protocol[1,29] exit:autolink-protocol[1,29] exit:autolink[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: Paragraph[0,31]
    children: Link[0,30] autolink url[1,29]
      children: Text[1,29] value="https://example.com/a&copy;b"
```

## prints {"mode":"beautify"}: code

```
<https://example.com/a&copy;b>
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},"title"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](https://example.com/a&amp;copy;b "title")
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},"title"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},""]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](https://example.com/a&amp;copy;b "")
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},""]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](/next)
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"mailto:https://example.com/a&copy;b"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](mailto:https://example.com/a&amp;copy;b)
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"mailto:https://example.com/a&copy;b"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","index":0,"do":"setValue","args":["changed"]}]}}: code

```
[changed](https://example.com/a&amp;copy;b)
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","index":0,"do":"setValue","args":["changed"]}]}}: visits

```
Text[1,29] value="https://example.com/a&copy;b" !setValue
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},"title"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](https://example.com/a&amp;copy;b "title")
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},"title"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},""]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](https://example.com/a&amp;copy;b "")
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"title"},""]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](/next)
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"mailto:https://example.com/a&copy;b"]}]}}: code

```
[https\:\/\/example\.com\/a&amp;copy;b](mailto:https://example.com/a&amp;copy;b)
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","do":"setText","args":[{"Part":"url"},"mailto:https://example.com/a&copy;b"]}]}}: visits

```
Link[0,30] !setText
```

## prints {"mode":"minify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","index":0,"do":"setValue","args":["changed"]}]}}: code

```
[changed](https://example.com/a&amp;copy;b)
```

## prints {"mode":"minify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","index":0,"do":"setValue","args":["changed"]}]}}: visits

```
Text[1,29] value="https://example.com/a&copy;b" !setValue
```

## prints {"mode":"copy"}: code

```
<https://example.com/a&copy;b>

```
