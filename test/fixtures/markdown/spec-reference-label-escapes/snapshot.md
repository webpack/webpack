## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,8] exit:data[0,8] enter:character-escape[8,10] exit:character-escape[8,10] enter:data[10,42] exit:data[10,42] exit:chunk-text[0,42] exit:paragraph[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,56] enter:chunk-text[44,55] enter:data[44,52] exit:data[44,52] enter:character-escape[52,54] exit:character-escape[52,54] enter:data[54,55] exit:data[54,55] exit:chunk-text[44,55] exit:paragraph[44,56] end=56
```

## parses: tree

```
Root[0,56]
  children[0]: Definition[0,43] name="foo*bar\\]" value="Foo*bar\\]" url[12,20] title[22,41]
  children[1]: Paragraph[44,56]
    children: LinkReference[44,55] name="foo*bar\\]" value="Foo*bar\\]"
      children[0]: Text[45,52] value="Foo*bar"
      children[1]: Text[52,54] value="]"
```

## prints {"mode":"beautify"}: code

```
[Foo*bar\]]: <my_(url)> "title (with parens)"

[Foo*bar\]]
```

## prints {"mode":"copy"}: code

```
[Foo*bar\]]:my_(url) 'title (with parens)'

[Foo*bar\]]

```
