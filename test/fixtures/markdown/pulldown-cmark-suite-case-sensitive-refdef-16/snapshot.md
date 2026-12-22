## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,6] exit:data[0,6] enter:data[6,8] exit:data[6,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,19] enter:chunk-text[10,18] enter:data[10,16] exit:data[10,16] enter:data[16,18] exit:data[16,18] exit:chunk-text[10,18] exit:paragraph[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,80] enter:chunk-text[20,79] enter:data[20,49] exit:data[20,49] enter:data[49,79] exit:data[49,79] exit:chunk-text[20,79] exit:paragraph[20,80] end=80
```

## parses: tree

```
Root[0,80]
  children[0]: Paragraph[0,9]
    children: LinkReference[0,8] name="link" value="Link"
      children: Text[1,5] value="Link"
  children[1]: Paragraph[10,19]
    children: LinkReference[10,18] name="link" value="link"
      children: Text[11,15] value="link"
  children[2]: Definition[20,49] name="link" value="Link" url[28,48]
  children[3]: Definition[49,80] name="link" value="link" url[57,79]
```

## prints {"mode":"beautify"}: code

```
[Link][]

[link][]

[Link]: https://example.com/

[link]: https://rust-lang.org/
```

## prints {"mode":"copy"}: code

```
[Link][]

[link][]

[Link]: https://example.com/
[link]: https://rust-lang.org/

```
