## tokenizes: tokens

```
enter:paragraph[0,128] enter:chunk-text[0,128] enter:data[0,128] exit:data[0,128] exit:chunk-text[0,128] exit:paragraph[0,128] end=128
```

## parses: tree

```
Root[0,128]
  children: Paragraph[0,128]
    children: Text[0,128] value="[a](1(2(3(4(5(6(7(8(9(10(11(12(13(14(15(16(17(18(19(20(21(22(23(24(25(26(27(28(29(30(31(32(33())))))))))))))))))))))))))))))))))"
```

## prints {"mode":"beautify"}: code

```
[a](1(2(3(4(5(6(7(8(9(10(11(12(13(14(15(16(17(18(19(20(21(22(23(24(25(26(27(28(29(30(31(32(33())))))))))))))))))))))))))))))))))
```
