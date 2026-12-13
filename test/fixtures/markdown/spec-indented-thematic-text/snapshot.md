## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Text[0,3] value="Foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[8,11] value="***"
```

## prints {"mode":"beautify"}: code

```
Foo
\*\*\*
```

## prints {"mode":"copy"}: code

```
Foo
    ***

```
