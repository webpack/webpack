## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children[0]: Text[0,3] value="Foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[5,6] value="="
```

## prints {"mode":"beautify"}: code

```
Foo
\=
```

## prints {"mode":"copy"}: code

```
Foo
	=
```
