## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,18] enter:data[0,1] exit:data[0,1] enter:data[1,11] exit:data[1,11] enter:data[11,13] exit:data[11,13] enter:data[13,18] exit:data[13,18] exit:chunk-text[0,18] exit:paragraph[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Paragraph[0,18]
    children[0]: Text[0,1] value="`"
    children[1]: Text[1,11] value="http://a.b"
    children[2]: Text[11,13] value="``"
    children[3]: Text[13,18] value="&"
```

## prints {"mode":"beautify"}: code

```
`http://a.b``&amp;
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
`[http://a.b&#96;&#96;](http://a.b``)&amp;
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
`[http://a.b&#96;&#96;](http://a.b``)&amp;
```
