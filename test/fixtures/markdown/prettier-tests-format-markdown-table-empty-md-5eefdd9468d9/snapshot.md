## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:data[0,31] exit:data[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children: Paragraph[0,32]
    children: Text[0,31] value="Foo | Bar\n--- | ---\nX   |\nY   |"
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
