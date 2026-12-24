## tokenizes: tokens

```
enter:paragraph[0,25] enter:chunk-text[0,24] enter:data[0,5] exit:data[0,5] enter:autolink[5,24] enter:autolink-protocol[6,23] exit:autolink-protocol[6,23] exit:autolink[5,24] exit:chunk-text[0,24] exit:paragraph[0,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,52] enter:chunk-text[26,51] enter:data[26,27] exit:data[26,27] enter:data[27,32] exit:data[27,32] enter:autolink[32,51] enter:autolink-protocol[33,50] exit:autolink-protocol[33,50] exit:autolink[32,51] exit:chunk-text[26,51] exit:paragraph[26,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,63] enter:chunk-text[53,62] enter:data[53,62] exit:data[53,62] exit:chunk-text[53,62] exit:paragraph[53,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Paragraph[0,25]
    children[0]: LinkReference[0,5] name="one" value="one"
      children: Text[1,4] value="one"
    children[1]: Link[5,24] autolink url[6,23]
      children: Text[6,23] value="https://a.example"
  children[1]: Paragraph[26,52]
    children[0]: ImageReference[26,32] name="one" value="one"
      children: Text[28,31] value="one"
    children[1]: Link[32,51] autolink url[33,50]
      children: Text[33,50] value="https://a.example"
  children[2]: Definition[53,63] name="one" value="one" url[60,62]
```

## prints {"mode":"beautify"}: code

```
[one]<https://a.example>

![one]<https://a.example>

[one]: /u
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: code

```
[one][][site](https://a.example)

![one][][site](https://a.example)

[one]: /u
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: visits

```
Text[1,4]
Text[6,23] !replaceWith
Text[64,68]
Text[28,31]
Text[33,50] !replaceWith
Text[69,73]
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"one","do":"replaceWith","args":["new"]},{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: code

```
[new][one][site](https://a.example)

![new][one][site](https://a.example)

[one]: /u
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"one","do":"replaceWith","args":["new"]},{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: visits

```
Text[1,4] !replaceWith
Text[64,67]
Text[6,23] !replaceWith
Text[68,72]
Text[28,31] !replaceWith
Text[73,76]
Text[33,50] !replaceWith
Text[77,81]
```

## prints {"mode":"minify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"one","do":"replaceWith","args":["new"]},{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: code

```
[new][one][site](https://a.example)

![new][one][site](https://a.example)

[one]: /u
```

## prints {"mode":"minify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"one","do":"replaceWith","args":["new"]},{"type":"Text","source":"https","do":"replaceWith","args":["site"]}]}}: visits

```
Text[1,4] !replaceWith
Text[64,67]
Text[6,23] !replaceWith
Text[68,72]
Text[28,31] !replaceWith
Text[73,76]
Text[33,50] !replaceWith
Text[77,81]
```

## prints {"mode":"copy"}: code

```
[one]<https://a.example>

![one]<https://a.example>

[one]: /u

```
