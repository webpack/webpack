## tokenizes: tokens

```
enter:atx-heading[0,119] enter:atx-heading-sequence[0,2] exit:atx-heading-sequence[0,2] enter:atx-heading-text[3,118] enter:chunk-text[3,118] enter:data[3,45] exit:data[3,45] enter:html-text[45,85] exit:html-text[45,85] enter:data[85,113] exit:data[85,113] enter:html-text[113,117] exit:html-text[113,117] enter:data[117,118] exit:data[117,118] exit:chunk-text[3,118] exit:atx-heading-text[3,118] exit:atx-heading[0,119] end=119
```

## parses: tree

```
Root[0,119]
  children: Heading[0,119] value=2
    children[0]: Text[3,45] value="LaraCart - Laravel Shopping Cart Package ("
    children[1]: Html[45,85] value="<a href=\"http://laracart.lukepolo.com/\">"
    children[2]: Text[85,113] value="http://laracart.lukepolo.com"
    children[3]: Html[113,117] value="</a>"
    children[4]: Text[117,118] value=")"
```

## prints {"mode":"beautify"}: code

```
## LaraCart - Laravel Shopping Cart Package (<a href="http://laracart.lukepolo.com/">http://laracart.lukepolo.com</a>)

```
