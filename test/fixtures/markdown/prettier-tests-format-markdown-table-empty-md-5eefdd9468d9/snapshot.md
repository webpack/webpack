## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:data[0,31] exit:data[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children: Paragraph[0,32]
    children[0]: Text[0,9] value="Foo | Bar"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,19] value="--- | ---"
    children[3]: Text[19,20] value="\n"
    children[4]: Text[20,25] value="X   |"
    children[5]: Text[25,26] value="\n"
    children[6]: Text[26,31] value="Y   |"
```

## prints {"mode":"beautify"}: code

```
Foo | Bar
--- | ---
X   |
Y   |
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
| Foo | Bar |
| --- | --- |
| X |  |
| Y |  |
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
| Foo | Bar |
| --- | --- |
| X |  |
| Y |  |
```

## prints {"mode":"copy"}: code

```
Foo | Bar
--- | ---
X   |
Y   |

```
