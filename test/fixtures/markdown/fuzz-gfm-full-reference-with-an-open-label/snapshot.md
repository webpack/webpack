## tokenizes: tokens

```
enter:paragraph[0,72] enter:chunk-text[0,71] enter:data[0,60] exit:data[0,60] enter:data[60,65] exit:data[60,65] enter:data[65,69] exit:data[65,69] enter:data[69,71] exit:data[69,71] exit:chunk-text[0,71] exit:paragraph[0,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:paragraph[73,86] enter:chunk-text[73,85] enter:data[73,77] exit:data[73,77] enter:data[77,85] exit:data[77,85] exit:chunk-text[73,85] exit:paragraph[73,86] end=86
```

## parses: tree

```
Root[0,86]
  children[0]: Definition[0,14] name="foo" value="\nfoo\n" url[9,13]
  children[1]: Paragraph[14,72]
    children[0]: Text[14,17] value="bar"
    children[1]: Text[17,18] value="\n"
    children[2]: Text[18,31] value="| foo | bar |"
    children[3]: Text[31,32] value="\n"
    children[4]: Text[32,45] value="| --- | --- |"
    children[5]: Text[45,46] value="\n"
    children[6]: Text[46,59] value="| baz | bim |"
    children[7]: Text[59,60] value="\n"
    children[8]: LinkReference[60,65] name="foo" value="foo"
      children: Text[61,64] value="foo"
    children[9]: Text[65,71] value="[ref[]"
  children[2]: Paragraph[73,86]
    children: Text[73,85] value="[ref[]: /uri"
```

## prints {"mode":"beautify"}: code

```
[
foo
]: /url

bar
| foo | bar |
| --- | --- |
| baz | bim |
[foo][ref[]

[ref[]: /uri
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[
foo
]: /url

bar

| foo | bar |
| --- | --- |
| baz | bim |
| [foo][ref[] |  |

[ref[]: /uri
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
[
foo
]: /url

bar

| foo | bar |
| --- | --- |
| baz | bim |
| [foo][ref[] |  |

[ref[]: /uri
```

## prints {"mode":"copy"}: code

```
[
foo
]: /url
bar
| foo | bar |
| --- | --- |
| baz | bim |
[foo][ref[]

[ref[]: /uri

```
