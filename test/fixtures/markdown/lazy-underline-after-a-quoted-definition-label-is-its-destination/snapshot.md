## tokenizes: tokens

```
enter:block-quote[0,13] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] exit:block-quote[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,20] enter:chunk-text[14,19] enter:data[14,19] exit:data[14,19] exit:chunk-text[14,19] exit:paragraph[14,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Blockquote[0,13]
    children: Definition[2,13] name="foo" value="foo" url[9,12]
  children[1]: Paragraph[14,20]
    children: LinkReference[14,19] name="foo" value="foo"
      children: Text[15,18] value="foo"
```

## prints {"mode":"beautify"}: code

```
> [foo]: ===

[foo]
```

## prints {"mode":"copy"}: code

```
> [foo]:
===

[foo]

```
