## tokenizes: tokens

```
enter:paragraph[0,45] enter:chunk-text[0,44] enter:data[0,8] exit:data[0,8] enter:data[8,15] exit:data[8,15] enter:data[15,26] exit:data[15,26] enter:data[26,31] exit:data[26,31] enter:data[31,44] exit:data[31,44] exit:chunk-text[0,44] exit:paragraph[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:paragraph[46,296] enter:chunk-text[46,295] enter:data[46,115] exit:data[46,115] enter:data[115,176] exit:data[115,176] enter:data[176,235] exit:data[176,235] enter:data[235,295] exit:data[235,295] exit:chunk-text[46,295] exit:paragraph[46,296] end=296
```

## parses: tree

```
Root[0,296]
  children[0]: Paragraph[0,45]
    children[0]: Text[0,8] value="see the "
    children[1]: LinkReference[8,14] name="many" value="many"
      children: Text[9,13] value="many"
    children[2]: Text[14,15] value=" "
    children[3]: LinkReference[15,25] name="articles" value="articles"
      children: Text[16,24] value="articles"
    children[4]: Text[25,26] value=" "
    children[5]: LinkReference[26,30] name="on" value="on"
      children: Text[27,29] value="on"
    children[6]: Text[30,31] value=" "
    children[7]: LinkReference[31,43] name="quickcheck" value="QuickCheck"
      children: Text[32,42] value="QuickCheck"
    children[8]: Text[43,44] value="."
  children[1]: Definition[46,115] name="many" value="many" url[54,114]
  children[2]: Definition[115,176] name="articles" value="articles" url[127,175]
  children[3]: Definition[176,235] name="on" value="on" url[182,234]
  children[4]: Definition[235,296] name="quickcheck" value="QuickCheck" url[249,295]
```

## prints {"mode":"beautify"}: code

```
see the [many] [articles] [on] [QuickCheck].

[many]: https://medium.com/@jlouis666/quickcheck-advice-c357efb4e7e6

[articles]: http://www.quviq.com/products/erlang-quickcheck/

[on]: https://wiki.haskell.org/Introduction_to_QuickCheck1

[QuickCheck]: https://hackage.haskell.org/package/QuickCheck
```

## prints {"mode":"copy"}: code

```
see the [many] [articles] [on] [QuickCheck].

[many]: https://medium.com/@jlouis666/quickcheck-advice-c357efb4e7e6
[articles]: http://www.quviq.com/products/erlang-quickcheck/
[on]: https://wiki.haskell.org/Introduction_to_QuickCheck1
[QuickCheck]: https://hackage.haskell.org/package/QuickCheck

```
