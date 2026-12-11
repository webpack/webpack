## tokenizes: tokens

```
enter:paragraph[0,288] enter:chunk-text[0,287] enter:data[0,96] exit:data[0,96] enter:data[96,287] exit:data[96,287] exit:chunk-text[0,287] exit:paragraph[0,288] end=288
```

## parses: tree

```
Root[0,288]
  children: Paragraph[0,288]
    children: Text[0,287] value="[^hello]: this is a long long long long long long long long long long long long long paragraph.\n[^world]: this is a long long long long long long long long long long long long long paragraph.\n          this is a long long long long long long long long long long long long long paragraph."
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

[^world]: this is a long long long long long long long long long long long long long paragraph\.
          this is a long long long long long long long long long long long long long paragraph\.
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
[^hello]: this is a long long long long long long long long long long long long long paragraph.

[^world]: this is a long long long long long long long long long long long long long paragraph\.
          this is a long long long long long long long long long long long long long paragraph\.
```
