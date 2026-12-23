## tokenizes: tokens

```
enter:block-quote[0,82] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,47] enter:data[2,18] exit:data[2,18] enter:data[18,47] exit:data[18,47] exit:chunk-text[2,47] enter:block-quote-prefix[48,49] exit:block-quote-prefix[48,49] enter:block-quote-prefix[50,52] exit:block-quote-prefix[50,52] enter:chunk-text[52,59] enter:data[52,59] exit:data[52,59] exit:chunk-text[52,59] enter:chunk-text[60,81] enter:data[60,81] exit:data[60,81] exit:chunk-text[60,81] exit:block-quote[0,82] end=82
```

## parses: tree

```
Root[0,82]
  children: Blockquote[0,82]
    children[0]: Paragraph[2,48]
      children[0]: Text[2,18] value="Rewriting it in "
      children[1]: LinkReference[18,24] name="rust" value="Rust"
        children: Text[19,23] value="Rust"
      children[2]: Text[24,47] value=" is usually a bad idea."
    children[1]: Definition[52,82] name="rust" value="Rust" url[60,81]
```

## prints {"mode":"beautify"}: code

```
> Rewriting it in [Rust] is usually a bad idea.
>
> [Rust]: https://rust-lang.org
```

## prints {"mode":"copy"}: code

```
> Rewriting it in [Rust] is usually a bad idea.
>
> [Rust]:
https://rust-lang.org

```
