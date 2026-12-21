## tokenizes: tokens

```
length 4792, sha256 5c1473bd617ad0c9
at-keyword[0,13|1,13] whitespace[13,14] ident[14,18] whitespace[18,19] left-parenthesis[19,20] ident[20,25] right-parenthesis[25,26] comma[26,27] left-parenthesis[27,28] ident[28,38] right-parenthesis
…
5,10626] ident[10626,10627] left-curly-bracket[10627,10628] ident[10628,10631] colon[10631,10632] number[10632,10633]integer right-curly-bracket[10633,10634] right-curly-bracket[10634,10635] end=10635
```

## parses: tree

```
length 18228, sha256 b9955382a8b415a0
Stylesheet[0,10635]
  rules[0]: AtRule[0,39] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,18] value="--m0"
    prelude[2]: Whitespace[18,19] valu
…
prelude: Ident[10626,10627] value="a"
      declarations: Declaration[10628,10633] name="top" name[10628,10631] value[10632,10633]
        value: Number[10632,10633] value=0 integer value[10632,10633]
```

## prints {"mode":"beautify"}: code

```
length 10676, sha256 d0a132f321ab9713
@custom-media --m0 (color), (monochrome);
@custom-media --m1 (color), (monochrome);
@custom-media --m2 (color), (monochrome);
@custom-media --m3 (color), (monochrome);
@custom-media --m4 (color), (mon
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa) {
  a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
length 10635, sha256 182b3dafffc573eb
@custom-media --m0 (color),(monochrome);@custom-media --m1 (color),(monochrome);@custom-media --m2 (color),(monochrome);@custom-media --m3 (color),(monochrome);@custom-media --m4 (color),(monochrome);
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa){a{top:0}}
```

## prints {"mode":"copy"}: code

```
length 10635, sha256 182b3dafffc573eb
@custom-media --m0 (color),(monochrome);@custom-media --m1 (color),(monochrome);@custom-media --m2 (color),(monochrome);@custom-media --m3 (color),(monochrome);@custom-media --m4 (color),(monochrome);
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa){a{top:0}}
```

## prints {"print":"cssMinify","customMedia":true}: code

```
length 1068340, sha256 db1a0eec63783eef
@custom-media --m0 (color),(monochrome);@custom-media --m1 (color),(monochrome);@custom-media --m2 (color),(monochrome);@custom-media --m3 (color),(monochrome);@custom-media --m4 (color),(monochrome);
…
AwC,wCAAwC,yCAAyC,yCAAyC,ykwgCAAg6T"}
── warnings
CSS minification: writing every @custom-media and @custom-selector name out would grow the stylesheet past its size bound, so some are left as written
```
