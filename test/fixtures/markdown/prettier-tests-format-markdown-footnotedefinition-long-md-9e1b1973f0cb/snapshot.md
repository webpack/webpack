## tokenizes: tokens

```
enter:paragraph[0,288] enter:chunk-text[0,287] enter:data[0,96] exit:data[0,96] enter:data[96,287] exit:data[96,287] exit:chunk-text[0,287] exit:paragraph[0,288] end=288
```

## parses: tree

```
Root[0,288]
  children: Paragraph[0,288]
    children[0]: Text[0,95] value="[^hello]: this is a long long long long long long long long long long long long long paragraph."
    children[1]: Text[95,96] value="\n"
    children[2]: Text[96,191] value="[^world]: this is a long long long long long long long long long long long long long paragraph."
    children[3]: Text[191,192] value="\n"
    children[4]: Text[202,287] value="this is a long long long long long long long long long long long long long paragraph."
```

## prints {"mode":"beautify"}: code

```
[^hello]: this is a long long long long long long long long long long long long long paragraph.
[^world]: this is a long long long long long long long long long long long long long paragraph.
this is a long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
[^hello]: this is a long long long long long long long long long long long long long paragraph.

[^world]: this is a long long long long long long long long long long long long long paragraph.
    this is a long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
[^hello]: this is a long long long long long long long long long long long long long paragraph.

[^world]: this is a long long long long long long long long long long long long long paragraph.
    this is a long long long long long long long long long long long long long paragraph.
```

## prints {"mode":"copy"}: code

```
[^hello]: this is a long long long long long long long long long long long long long paragraph.
[^world]: this is a long long long long long long long long long long long long long paragraph.
          this is a long long long long long long long long long long long long long paragraph.

```
