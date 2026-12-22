## tokenizes: tokens

```
enter:block-quote[0,41] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,29] enter:data[22,29] exit:data[22,29] exit:chunk-text[22,29] enter:block-quote-prefix[31,32] exit:block-quote-prefix[31,32] enter:block-quote-prefix[34,36] exit:block-quote-prefix[34,36] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:block-quote[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children: Blockquote[0,41]
    children[0]: Definition[2,31] name="x" value="x" url[7,11] title[13,28]
    children[1]: Paragraph[36,41]
      children: LinkReference[36,39] name="x" value="x"
        children: Text[37,38] value="x"
```

## prints {"mode":"beautify"}: code

```
> [x]: /url "first&#13;&#10;second"
>
> [x]
```

## prints {"mode":"copy"}: code

```
> [x]: /url "first\r
> second"\r
>\r
> [x]\r

```

## prints {"mode":"copy","visit":{"types":["Definition"],"fields":["textOf:title","startOf:title","endOf:title"],"exit":false}}: code

```
> [x]: /url "first\r
> second"\r
>\r
> [x]\r

```

## prints {"mode":"copy","visit":{"types":["Definition"],"fields":["textOf:title","startOf:title","endOf:title"],"exit":false}}: visits

```
Definition[2,31] textOf:title="first\r\nsecond" startOf:title=13 endOf:title=28
```
