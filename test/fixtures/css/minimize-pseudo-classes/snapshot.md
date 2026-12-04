## tokenizes: tokens

```
comment[0,63|2,61|0,2]/* whitespace[63,64] delim[64,65] ident[65,71] colon[71,72] ident[72,85] whitespace[85,86] left-curly-bracket[86,87] whitespace[87,88] ident[88,95] colon[95,96] whitespace[96,97] dimension[97,100|97,98|98,100]integer whitespace[100,101] ident[101,106] whitespace[106,107] right-curly-bracket[107,108] whitespace[108,109] comment[109,178|111,176|109,111]/* whitespace[178,179] delim[179,180] ident[180,186] colon[186,187] function[187,191|187,190] colon[191,192] ident[192,205] right-parenthesis[205,206] whitespace[206,207] left-curly-bracket[207,208] whitespace[208,209] ident[209,216] colon[216,217] whitespace[217,218] ident[218,222] whitespace[222,223] right-curly-bracket[223,224] whitespace[224,225] comment[225,287|227,285|225,227]/* whitespace[287,288] delim[288,289] ident[289,295] colon[295,296] ident[296,301] whitespace[301,302] left-curly-bracket[302,303] whitespace[303,304] ident[304,309] colon[309,310] whitespace[310,311] ident[311,314] whitespace[314,315] right-curly-bracket[315,316] whitespace[316,317] end=317
```

## parses: tree

```
Stylesheet[63,317]
  rules[0]: QualifiedRule[64,108] block[86,108]
    prelude[0]: Delim[64,65] value="."
    prelude[1]: Ident[65,71] value="button"
    prelude[2]: Colon[71,72] value=":"
    prelude[3]: Ident[72,85] value="focus-visible"
    prelude[4]: Whitespace[85,86] value=" "
    declarations: Declaration[88,107] name="outline" name[88,95] value[97,106]
      value[0]: Dimension[97,100] name="px" value=2 integer name[98,100] value[97,98]
      value[1]: Whitespace[100,101] value=" "
      value[2]: Ident[101,106] value="solid"
  rules[1]: QualifiedRule[179,224] block[207,224]
    prelude[0]: Delim[179,180] value="."
    prelude[1]: Ident[180,186] value="button"
    prelude[2]: Colon[186,187] value=":"
    prelude[3]: Function[187,206] name="not" name[187,190]
      value[0]: Colon[191,192] value=":"
      value[1]: Ident[192,205] value="focus-visible"
    prelude[4]: Whitespace[206,207] value=" "
    declarations: Declaration[209,223] name="outline" name[209,216] value[218,222]
      value: Ident[218,222] value="none"
  rules[2]: QualifiedRule[288,316] block[302,316]
    prelude[0]: Delim[288,289] value="."
    prelude[1]: Ident[289,295] value="button"
    prelude[2]: Colon[295,296] value=":"
    prelude[3]: Ident[296,301] value="focus"
    prelude[4]: Whitespace[301,302] value=" "
    declarations: Declaration[304,315] name="color" name[304,309] value[311,314]
      value: Ident[311,314] value="red"
```

## prints {"mode":"minify"}: code

```
/*! a pseudo-class the caller asked to be written as a class */.button:focus-visible{outline:2px solid}/*! ...at any depth, since the argument holds selectors of its own */.button:not(:focus-visible){outline:none}/*! ...while one nothing named stays the pseudo-class it is */.button:focus{color:red}
```

## prints {"print":"cssMinify","environment":{"browsers":["and_chr 156","and_ff 159","and_qq 14.9","and_uc 15.5","android 156","chrome 156","chrome 155","chrome 154","chrome 153","chrome 152","chrome 151","chrome 150","chrome 109","edge 155","edge 154","edge 153","edge 152","firefox 159","firefox 158","firefox 156","firefox 155","firefox 153","ios_saf 27.0","ios_saf 26.6","ios_saf 26.5","ios_saf 18.5-18.7","kaios 3.0-3.1","kaios 2.5","op_mini all","op_mob 80","opera 135","opera 134","safari 27","safari 26.6","samsung 30","samsung 29"],"vendorPrefixes":true},"svg":false,"extractComments":false,"pseudoClasses":{"focus-visible":"focus-visible"}}: code

```
/*! a pseudo-class the caller asked to be written as a class */.button.focus-visible{outline:2px solid}/*! ...at any depth, since the argument holds selectors of its own */.button:not(.focus-visible){outline:none}/*! ...while one nothing named stays the pseudo-class it is */.button:focus{color:red}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":["/*! a pseudo-class the caller asked to be written as a class */\n.button:focus-visible { outline: 2px solid }\n/*! ...at any depth, since the argument holds selectors of its own */\n.button:not(:focus-visible) { outline: none }\n/*! ...while one nothing named stays the pseudo-class it is */\n.button:focus { color: red }\n"],"names":[],"mappings":"+DACA,6GAEA,uGAEA"}
```
