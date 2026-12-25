## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,6] exit:data[0,6] enter:autolink[6,28] enter:autolink-protocol[7,27] exit:autolink-protocol[7,27] exit:autolink[6,28] enter:data[28,29] exit:data[28,29] enter:data[29,30] exit:data[29,30] enter:data[30,33] exit:data[30,33] enter:data[33,36] exit:data[33,36] enter:data[36,38] exit:data[36,38] exit:chunk-text[0,38] exit:paragraph[0,39] end=39
```

## parses: tree

````
Root[0,39]
  children: Paragraph[0,39]
    children[0]: Text[0,5] value="_foo*"
    children[1]: Text[5,6] value="\n"
    children[2]: Link[6,28] autolink url[7,27]
      children: Text[7,27] value="https://foo.bar.`baz"
    children[3]: Text[28,29] value="`"
    children[4]: Text[29,30] value="\n"
    children[5]: Text[30,33] value="```"
    children[6]: Text[33,36] value="foo"
    children[7]: Text[36,38] value="``"
````

## prints {"mode":"beautify"}: code

````
_foo*
<https://foo.bar.`baz>`
```foo``
````

## prints {"mode":"copy"}: code

````
_foo*
<https://foo.bar.`baz>`
```foo``

````
