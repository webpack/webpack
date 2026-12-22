## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,2] exit:data[0,2] enter:data[2,5] exit:data[2,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,14] enter:chunk-text[7,13] enter:data[7,13] exit:data[7,13] exit:chunk-text[7,13] exit:paragraph[7,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:atx-heading[15,55] enter:atx-heading-sequence[15,16] exit:atx-heading-sequence[15,16] enter:atx-heading-text[17,54] enter:chunk-text[17,54] enter:data[17,27] exit:data[17,27] enter:data[27,28] exit:data[27,28] enter:data[28,29] exit:data[28,29] enter:data[29,31] exit:data[29,31] enter:data[31,46] exit:data[31,46] enter:data[46,54] exit:data[46,54] exit:chunk-text[17,54] exit:atx-heading-text[17,54] exit:atx-heading[15,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,153] enter:chunk-text[56,152] enter:data[56,98] exit:data[56,98] enter:data[98,152] exit:data[98,152] exit:chunk-text[56,152] exit:paragraph[56,153] end=153
```

## parses: tree

```
Root[0,153]
  children[0]: Paragraph[0,6]
    children: LinkReference[0,5] name="a" value="a"
  children[1]: Definition[7,14] name="a" value="a" url[12,13]
  children[2]: Heading[15,55] value=1
    children[0]: Text[17,27] value="assimp-rs "
    children[1]: LinkReference[27,54] name="crates" value="crates"
      children: ImageReference[28,45] name="crates-badge" value="crates-badge"
  children[3]: Definition[56,98] name="crates" value="crates" url[66,97]
  children[4]: Definition[98,153] name="crates-badge" value="crates-badge" url[114,152]
```

## prints {"mode":"beautify"}: code

```
[][a]

[a]: b

# assimp-rs [![][crates-badge]][crates]

[crates]: https://crates.io/crates/assimp

[crates-badge]: http://meritbadge.herokuapp.com/assimp
```

## prints {"mode":"copy"}: code

```
[][a]

[a]: b

# assimp-rs [![][crates-badge]][crates]

[crates]: https://crates.io/crates/assimp
[crates-badge]: http://meritbadge.herokuapp.com/assimp

```
