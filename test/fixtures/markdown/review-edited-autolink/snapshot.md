## tokenizes: tokens

```
enter:paragraph[0,27] enter:chunk-text[0,26] enter:autolink[0,26] enter:autolink-protocol[1,25] exit:autolink-protocol[1,25] exit:autolink[0,26] exit:chunk-text[0,26] exit:paragraph[0,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,61] enter:chunk-text[28,60] enter:autolink[28,60] enter:autolink-protocol[29,59] exit:autolink-protocol[29,59] exit:autolink[28,60] exit:chunk-text[28,60] exit:paragraph[28,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: Paragraph[0,27]
    children: Link[0,26] autolink url[1,25]
      children: Text[1,25] value="https://example.test/old"
  children[1]: Paragraph[28,61]
    children: Link[28,60] autolink url[29,59]
      children: Text[29,59] value="https://example.test/?a=&copy;"
```

## prints {"mode":"beautify"}: code

```
<https://example.test/old>

<https://example.test/?a=&copy;>
```

## prints {"mode":"beautify","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","source":"<https://example.test/old","do":"setText","args":[{"Part":"url"},"https://example.test/?a=1&b=2"]},{"type":"Link","source":"<https://example.test/?","do":"setText","args":[{"Part":"title"},"title"]}]}}: code

```
[https://example.test/old](https://example.test/?a=1&amp;b=2)

[https\:\/\/example\.test\/\?a\=&amp;copy;](https://example.test/?a=&amp;copy; "title")
```

## prints {"mode":"beautify","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","source":"<https://example.test/old","do":"setText","args":[{"Part":"url"},"https://example.test/?a=1&b=2"]},{"type":"Link","source":"<https://example.test/?","do":"setText","args":[{"Part":"title"},"title"]}]}}: visits

```
Link[0,26] textOf:url="https://example.test/old" !setText
Link[28,60] textOf:url="https://example.test/?a=&copy;" !setText
```

## prints {"mode":"copy"}: code

```
<https://example.test/old>

<https://example.test/?a=&copy;>

```
