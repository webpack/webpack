## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] end=4
```

## parses: tree

```
Root[0,4]
  children: Paragraph[0,4]
    children: Text[0,3] value="old"
```

## prints {"mode":"beautify"}: code

```
old
```

## prints {"mode":"beautify","visit":{"types":["Text","Link"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["[x](/url \"first\n\nsecond\")"]}]}}: code

```
[x](/url "first

second")
```

## prints {"mode":"beautify","visit":{"types":["Text","Link"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["[x](/url \"first\n\nsecond\")"]}]}}: visits

```
Text[0,3] !replaceWith
Text[5,30]
```

## prints {"mode":"beautify","visit":{"types":["Text","Emphasis","Strong"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["***a**b*"]}]}}: code

```
***a**b*
```

## prints {"mode":"beautify","visit":{"types":["Text","Emphasis","Strong"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["***a**b*"]}]}}: visits

```
Text[0,3] !replaceWith
Emphasis[5,13]
Strong[6,11]
Text[8,9]
Text[11,12]
```

## prints {"mode":"beautify","visit":{"types":["Text","Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["[a [b](c)](d)"]}]}}: code

```
[a [b](c)](d)
```

## prints {"mode":"beautify","visit":{"types":["Text","Link"],"fields":["textOf:url"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["[a [b](c)](d)"]}]}}: visits

```
Text[0,3] textOf:url=null !replaceWith
Text[5,8] textOf:url=null
Link[8,14] textOf:url="c"
Text[9,10] textOf:url=null
Text[14,18] textOf:url=null
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["~~*a~~b*c*"]}]}}: code

```
~~*a~~b*c*
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["~~*a~~b*c*"]}]}}: visits

```
Text[0,3] source="old" !replaceWith
Delete[5,11] source="~~*a~~"
Text[7,9] source="*a"
Text[11,12] source="b"
Emphasis[12,15] source="*c*"
Text[13,14] source="c"
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a* ~~*b~~ c*d*"]}]}}: code

```
a* ~~*b~~ c*d*
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a* ~~*b~~ c*d*"]}]}}: visits

```
Text[0,3] source="old" !replaceWith
Text[5,8] source="a* "
Delete[8,14] source="~~*b~~"
Text[10,12] source="*b"
Text[14,16] source=" c"
Emphasis[16,19] source="*d*"
Text[17,18] source="d"
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a_ ~~_b~~ c_d_"]}]}}: code

```
a_ ~~_b~~ c_d_
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a_ ~~_b~~ c_d_"]}]}}: visits

```
Text[0,3] source="old" !replaceWith
Text[5,8] source="a_ "
Delete[8,14] source="~~_b~~"
Text[10,12] source="_b"
Text[14,19] source=" c_d_"
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["~x *~a* b~"]}]}}: code

```
~x *~a* b~
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["~x *~a* b~"]}]}}: visits

```
Text[0,3] source="old" !replaceWith
Delete[5,15] source="~x *~a* b~"
Text[6,8] source="x "
Emphasis[8,12] source="*~a*"
Text[9,11] source="~a"
Text[12,14] source=" b"
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a* ~~*b~~ c*"]}]}}: code

```
a* ~~*b~~ c*
```

## prints {"mode":"beautify","dialect":"gfm","visit":{"types":["Text","Delete","Emphasis"],"fields":["source"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["a* ~~*b~~ c*"]}]}}: visits

```
Text[0,3] source="old" !replaceWith
Text[5,8] source="a* "
Delete[8,14] source="~~*b~~"
Text[10,12] source="*b"
Text[14,17] source=" c*"
```

## prints {"mode":"beautify","visit":{"types":["Text","InlineCode"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":[["`","`bar`"]]}]}}: code

````
\```bar``
````

## prints {"mode":"beautify","visit":{"types":["Text","InlineCode"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":[["`","`bar`"]]}]}}: visits

```
Text[0,3] value="old" !replaceWith
Text[5,6] value="`"
InlineCode[7,12] value="bar"
```

## prints {"mode":"beautify","visit":{"types":["Text","InlineCode"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":[["`bar`","`"]]}]}}: code

```
`bar`\`
```

## prints {"mode":"beautify","visit":{"types":["Text","InlineCode"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":[["`bar`","`"]]}]}}: visits

```
Text[0,3] value="old" !replaceWith
InlineCode[5,10] value="bar"
Text[11,12] value="`"
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["**new**"]}]}}: code

```
**new**
```

## prints {"mode":"beautify","visit":{"types":["Text"],"fields":["value"],"exit":false,"at":[{"type":"Text","source":"old","do":"replaceWith","args":["**new**"]}]}}: visits

```
Text[0,3] value="old" !replaceWith
Text[7,10] value="new"
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["*literal* &amp;"]}]}}: code

```
\*literal\* &amp;amp;
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["*literal* &amp;"]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["    code"]}]}}: code

```
&#32;   code
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["    code"]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["text  \nnext"]}]}}: code

```
text  &#10;next
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["text  \nnext"]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["\n\nnext"]}]}}: code

```
&#10;&#10;next
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["\n\nnext"]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["text   "]}]}}: code

```
text  &#32;
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["text   "]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["\ttext\r\n"]}]}}: code

```
&#9;text&#13;&#10;
```

## prints {"mode":"beautify","visit":{"types":["Text"],"exit":false,"at":[{"type":"Text","source":"old","do":"setValue","args":["\ttext\r\n"]}]}}: visits

```
Text[0,3] !setValue
```

## prints {"mode":"copy"}: code

```
old

```
