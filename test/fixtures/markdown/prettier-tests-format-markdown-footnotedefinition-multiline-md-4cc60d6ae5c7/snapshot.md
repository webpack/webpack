## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:code-indented[9,99] exit:code-indented[9,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:paragraph[100,148] enter:chunk-text[100,147] enter:data[100,147] exit:data[100,147] exit:chunk-text[100,147] exit:paragraph[100,148] enter:line-ending-blank[148,149] exit:line-ending-blank[148,149] enter:code-indented[149,229] exit:code-indented[149,229] enter:line-ending-blank[229,230] exit:line-ending-blank[229,230] enter:paragraph[230,358] enter:chunk-text[230,357] enter:data[230,357] exit:data[230,357] exit:chunk-text[230,357] exit:paragraph[230,358] enter:line-ending-blank[358,359] exit:line-ending-blank[358,359] enter:code-indented[359,439] exit:code-indented[359,439] end=439
```

## parses: tree

````
Root[0,439]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="[^fn1]:"
  children[1]: Code[9,99] value="> ```rs\n> fn main() {\n>     println!(\"this is some Rust!\");\n> }\n> ```\n" indented
  children[2]: Paragraph[100,148]
    children: Text[100,147] value="[^fn2]: Here is a footnote which includes code."
  children[3]: Code[149,229] value="```rs\nfn main() {\n    println!(\"this is some Rust!\");\n}\n```\n" indented
  children[4]: Paragraph[230,358]
    children: Text[230,357] value="[^fn2]: Here is a footnote which includes code. Here is a footnote which includes code. Here is a footnote which includes code."
  children[5]: Code[359,439] value="```rs\nfn main() {\n    println!(\"this is some Rust!\");\n}\n```\n" indented
````

## prints {"mode":"beautify"}: code

````
[^fn1]:

    > ```rs
    > fn main() {
    >     println!("this is some Rust!");
    > }
    > ```

[^fn2]: Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```

[^fn2]: Here is a footnote which includes code. Here is a footnote which includes code. Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```
````

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

````
[^fn1]: > ```rs
    > fn main() {
    >     println!("this is some Rust!");
    > }
    > ```

[^fn2]: Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```

[^fn2]: Here is a footnote which includes code. Here is a footnote which includes code. Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```
````

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

````
[^fn1]: > ```rs
    > fn main() {
    >     println!("this is some Rust!");
    > }
    > ```

[^fn2]: Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```

[^fn2]: Here is a footnote which includes code. Here is a footnote which includes code. Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```
````

## prints {"mode":"copy"}: code

````
[^fn1]:

    > ```rs
    > fn main() {
    >     println!("this is some Rust!");
    > }
    > ```

[^fn2]: Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```

[^fn2]: Here is a footnote which includes code. Here is a footnote which includes code. Here is a footnote which includes code.

    ```rs
    fn main() {
        println!("this is some Rust!");
    }
    ```

````
