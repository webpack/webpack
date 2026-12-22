## tokenizes: tokens

```
enter:paragraph[0,118] enter:chunk-text[0,117] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:data[2,34] exit:data[2,34] enter:data[34,51] exit:data[34,51] enter:data[51,62] exit:data[51,62] enter:data[62,63] exit:data[62,63] enter:data[63,64] exit:data[63,64] enter:data[64,94] exit:data[64,94] enter:data[94,109] exit:data[94,109] enter:data[109,117] exit:data[109,117] exit:chunk-text[0,117] exit:paragraph[0,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:paragraph[119,371] enter:chunk-text[119,370] enter:data[119,191] exit:data[119,191] enter:data[191,246] exit:data[191,246] enter:data[246,320] exit:data[246,320] enter:data[320,370] exit:data[320,370] exit:chunk-text[119,370] exit:paragraph[119,371] end=371
```

## parses: tree

```
Root[0,371]
  children[0]: Paragraph[0,118]
    children[0]: LinkReference[0,61] name="cratesio" value="cratesio"
      children: ImageReference[1,50] name="cratesio-image" value="cratesio-image"
        children: Text[3,33] value="debug-stub-derive on crates.io"
    children[1]: Text[61,62] value="\n"
    children[2]: LinkReference[62,117] name="docsrs" value="docsrs"
      children: ImageReference[63,108] name="docsrs-image" value="docsrs-image"
        children: Text[65,93] value="debug-stub-derive on docs.rs"
  children[1]: Definition[119,191] name="cratesio-image" value="cratesio-image" url[137,190]
  children[2]: Definition[191,246] name="cratesio" value="cratesio" url[203,245]
  children[3]: Definition[246,320] name="docsrs-image" value="docsrs-image" url[262,319]
  children[4]: Definition[320,371] name="docsrs" value="docsrs" url[330,370]
```

## prints {"mode":"beautify"}: code

```
[![debug-stub-derive on crates.io][cratesio-image]][cratesio]
[![debug-stub-derive on docs.rs][docsrs-image]][docsrs]

[cratesio-image]: https://img.shields.io/crates/v/debug_stub_derive.svg

[cratesio]: https://crates.io/crates/debug_stub_derive

[docsrs-image]: https://docs.rs/debug_stub_derive/badge.svg?version=0.3.0

[docsrs]: https://docs.rs/debug_stub_derive/0.3.0/
```

## prints {"mode":"copy"}: code

```
[![debug-stub-derive on crates.io][cratesio-image]][cratesio]
[![debug-stub-derive on docs.rs][docsrs-image]][docsrs]

[cratesio-image]: https://img.shields.io/crates/v/debug_stub_derive.svg
[cratesio]: https://crates.io/crates/debug_stub_derive
[docsrs-image]: https://docs.rs/debug_stub_derive/badge.svg?version=0.3.0
[docsrs]: https://docs.rs/debug_stub_derive/0.3.0/

```
