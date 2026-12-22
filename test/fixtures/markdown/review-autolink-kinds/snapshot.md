## tokenizes: tokens

```
enter:paragraph[0,28] enter:chunk-text[0,27] enter:autolink[0,27] enter:autolink-protocol[1,26] exit:autolink-protocol[1,26] exit:autolink[0,27] exit:chunk-text[0,27] exit:paragraph[0,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,45] enter:chunk-text[29,44] enter:autolink[29,44] enter:autolink-email[30,43] exit:autolink-email[30,43] exit:autolink[29,44] exit:chunk-text[29,44] exit:paragraph[29,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,72] enter:chunk-text[46,71] enter:data[46,71] exit:data[46,71] exit:chunk-text[46,71] exit:paragraph[46,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:paragraph[73,87] enter:chunk-text[73,86] enter:data[73,86] exit:data[73,86] exit:chunk-text[73,86] exit:paragraph[73,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:paragraph[88,104] enter:chunk-text[88,103] enter:data[88,103] exit:data[88,103] exit:chunk-text[88,103] exit:paragraph[88,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,121] enter:chunk-text[105,120] enter:data[105,120] exit:data[105,120] exit:chunk-text[105,120] exit:paragraph[105,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: Paragraph[0,28]
    children: Link[0,27] autolink url[1,26]
      children: Text[1,26] value="https://example.com/plain"
  children[1]: Paragraph[29,45]
    children: Link[29,44] autolink email url[30,43]
      children: Text[30,43] value="a@example.com"
  children[2]: Paragraph[46,72]
    children: Text[46,71] value="https://example.com/plain"
  children[3]: Paragraph[73,87]
    children: Text[73,86] value="a@example.com"
  children[4]: Paragraph[88,104]
    children: Text[88,103] value="www.example.com"
  children[5]: Paragraph[105,121]
    children: Text[105,120] value="WwW.example.com"
```

## prints {"mode":"beautify"}: code

```
<https://example.com/plain>

<a@example.com>

https://example.com/plain

a@example.com

www.example.com

WwW.example.com
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","index":0,"nth":0,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":1,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":2,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":3,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":4,"do":"setText","args":[{"Part":"url"},"www.example.com"]},{"type":"Link","index":0,"nth":5,"do":"setText","args":[{"Part":"url"},"WwW.example.com"]}]}}: code

```
[https://example.com/plain](http://https://example.com/plain)

<a@example.com>

[https://example.com/plain](http://https://example.com/plain)

[a@example.com](a@example.com)

[www.example.com](www.example.com)

[WwW.example.com](WwW.example.com)
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","index":0,"nth":0,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":1,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":2,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":3,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":4,"do":"setText","args":[{"Part":"url"},"www.example.com"]},{"type":"Link","index":0,"nth":5,"do":"setText","args":[{"Part":"url"},"WwW.example.com"]}]}}: visits

```
Link[0,27] textOf:url="https://example.com/plain" !setText
Link[29,44] textOf:url="a@example.com" !setText
Link[46,71] textOf:url="https://example.com/plain" !setText
Link[73,86] textOf:url="mailto:a@example.com" !setText
Link[88,103] textOf:url="http://www.example.com" !setText
Link[105,120] textOf:url="http://WwW.example.com" !setText
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"title"},"title"]}]}}: code

```
<https://example.com/plain>

[a@example.com](mailto:a@example.com "title")

https://example.com/plain

a@example.com

www.example.com

WwW.example.com
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"title"},"title"]}]}}: visits

```
Link[0,27]
Link[29,44] !setText
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
<https://example.com/plain>

[a@example.com](/next)

https://example.com/plain

a@example.com

www.example.com

WwW.example.com
```

## prints {"mode":"beautify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,27]
Link[29,44] !setText
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"a@","do":"setValue","args":["changed"]}]}}: code

```
<https://example.com/plain>

[changed](mailto:a@example.com)

https://example.com/plain

changed

www.example.com

WwW.example.com
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"a@","do":"setValue","args":["changed"]}]}}: visits

```
Text[1,26]
Text[30,43] !setValue
Text[46,71]
Text[73,86] !setValue
Text[88,103]
Text[105,120]
```

## prints {"mode":"minify","dialect":"gfm","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","index":0,"nth":0,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":1,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":2,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":3,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":4,"do":"setText","args":[{"Part":"url"},"www.example.com"]},{"type":"Link","index":0,"nth":5,"do":"setText","args":[{"Part":"url"},"WwW.example.com"]}]}}: code

```
[https://example.com/plain](http://https://example.com/plain)

<a@example.com>

[https://example.com/plain](http://https://example.com/plain)

[a@example.com](a@example.com)

[www.example.com](www.example.com)

[WwW.example.com](WwW.example.com)
```

## prints {"mode":"minify","dialect":"gfm","visit":{"types":["Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Link","index":0,"nth":0,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":1,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":2,"do":"setText","args":[{"Part":"url"},"http://https://example.com/plain"]},{"type":"Link","index":0,"nth":3,"do":"setText","args":[{"Part":"url"},"a@example.com"]},{"type":"Link","index":0,"nth":4,"do":"setText","args":[{"Part":"url"},"www.example.com"]},{"type":"Link","index":0,"nth":5,"do":"setText","args":[{"Part":"url"},"WwW.example.com"]}]}}: visits

```
Link[0,27] textOf:url="https://example.com/plain" !setText
Link[29,44] textOf:url="a@example.com" !setText
Link[46,71] textOf:url="https://example.com/plain" !setText
Link[73,86] textOf:url="mailto:a@example.com" !setText
Link[88,103] textOf:url="http://www.example.com" !setText
Link[105,120] textOf:url="http://WwW.example.com" !setText
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"title"},"title"]}]}}: code

```
<https://example.com/plain>

[a@example.com](mailto:a@example.com "title")

https://example.com/plain

a@example.com

www.example.com

WwW.example.com
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"title"},"title"]}]}}: visits

```
Link[0,27]
Link[29,44] !setText
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"url"},"/next"]}]}}: code

```
<https://example.com/plain>

[a@example.com](/next)

https://example.com/plain

a@example.com

www.example.com

WwW.example.com
```

## prints {"mode":"minify","visit":{"types":["Link"],"exit":false,"at":[{"type":"Link","source":"<a@","do":"setText","args":[{"Part":"url"},"/next"]}]}}: visits

```
Link[0,27]
Link[29,44] !setText
```

## prints {"mode":"minify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"a@","do":"setValue","args":["changed"]}]}}: code

```
<https://example.com/plain>

[changed](mailto:a@example.com)

https://example.com/plain

changed

www.example.com

WwW.example.com
```

## prints {"mode":"minify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"a@","do":"setValue","args":["changed"]}]}}: visits

```
Text[1,26]
Text[30,43] !setValue
Text[46,71]
Text[73,86] !setValue
Text[88,103]
Text[105,120]
```

## prints {"mode":"copy"}: code

```
<https://example.com/plain>

<a@example.com>

https://example.com/plain

a@example.com

www.example.com

WwW.example.com

```
