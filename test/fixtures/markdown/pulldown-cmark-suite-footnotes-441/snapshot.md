## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:data[0,30] exit:data[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:html-flow[32,41] exit:html-flow[32,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:code-indented[42,125] exit:code-indented[42,125] end=125
```

## parses: tree

```
Root[0,125]
  children[0]: Paragraph[0,31]
    children: Text[0,30] value="[^1]: footnote definition text"
  children[1]: Html[32,41] value="<!-- -->\n"
  children[2]: Code[42,125] value="// indented code block\nfn main() {\n    println!(\"hello world!\");\n}\n" indented
```

## prints {"mode":"beautify"}: code

```
[^1]: footnote definition text

<!-- -->

    // indented code block
    fn main() {
        println!("hello world!");
    }

```
