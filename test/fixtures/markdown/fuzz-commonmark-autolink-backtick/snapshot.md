## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:autolink[0,22] enter:autolink-protocol[1,21] exit:autolink-protocol[1,21] exit:autolink[0,22] enter:data[22,23] exit:data[22,23] enter:data[23,24] exit:data[23,24] enter:data[24,27] exit:data[24,27] enter:data[27,30] exit:data[27,30] enter:data[30,32] exit:data[30,32] exit:chunk-text[0,32] exit:paragraph[0,33] end=33
```

## parses: tree

````
Root[0,33]
  children: Paragraph[0,33]
    children[0]: Link[0,22] autolink url[1,21]
      children: Text[1,21] value="https://foo.bar.`baz"
    children[1]: Text[22,23] value="`"
    children[2]: Text[23,24] value="\n"
    children[3]: Text[24,27] value="```"
    children[4]: Text[27,30] value="foo"
    children[5]: Text[30,32] value="``"
````

## prints {"mode":"beautify"}: code

````
<https://foo.bar.`baz>`
```foo``
````

## prints {"mode":"copy"}: code

````
<https://foo.bar.`baz>`
```foo``

````
