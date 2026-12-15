## tokenizes: tokens

```
comment[0,110|2,108|0,2]/* whitespace[110,112] colon[112,113] ident[113,117] whitespace[117,118] left-curly-bracket[118,119] whitespace[119,122] ident[122,129] colon[129,130] whitespace[130,131] semicolon[131,132] whitespace[132,135] ident[135,141] colon[141,142] whitespace[142,143] left-square-bracket[143,144] number[144,145]integer comma[145,146] whitespace[146,147] string[147,150|148,149] comma[150,151] whitespace[151,152] left-curly-bracket[152,153] string[153,160|154,159] colon[160,161] whitespace[161,162] left-curly-bracket[162,163] string[163,166|164,165] colon[166,167] number[167,168]integer right-curly-bracket[168,169] right-curly-bracket[169,170] comma[170,171] whitespace[171,172] left-square-bracket[172,173] number[173,174]integer right-square-bracket[174,175] right-square-bracket[175,176] semicolon[176,177] whitespace[177,180] ident[180,192] colon[192,193] whitespace[193,194] function[194,203|194,202] ident[203,207] right-parenthesis[207,208] whitespace[208,209] left-curly-bracket[209,210] whitespace[210,211] ident[211,218] delim[218,219] function[219,223|219,222] ident[223,227] right-parenthesis[227,228] whitespace[228,229] right-curly-bracket[229,230] semicolon[230,231] whitespace[231,232] right-curly-bracket[232,233] whitespace[233,235] at-keyword[235,244|236,244] whitespace[244,245] left-parenthesis[245,246] function[246,256|246,255] string[256,267|257,266] comma[267,268] whitespace[268,269] left-curly-bracket[269,270] whitespace[270,271] string[271,281|272,280] colon[281,282] whitespace[282,283] number[283,286]integer whitespace[286,287] right-curly-bracket[287,288] right-parenthesis[288,289] right-parenthesis[289,290] whitespace[290,291] left-curly-bracket[291,292] whitespace[292,295] left-square-bracket[295,296] ident[296,302] right-square-bracket[302,303] whitespace[303,304] left-curly-bracket[304,305] whitespace[305,310] ident[310,320] colon[320,321] whitespace[321,322] ident[322,333] semicolon[333,334] whitespace[334,337] right-curly-bracket[337,338] whitespace[338,339] right-curly-bracket[339,340] whitespace[340,341] end=341
```

## parses: tree

```
Stylesheet[110,341]
  rules[0]: QualifiedRule[112,233] block[118,233]
    prelude[0]: Colon[112,113] value=":"
    prelude[1]: Ident[113,117] value="root"
    prelude[2]: Whitespace[117,118] value=" "
    declarations[0]: Declaration[122,131] name="--empty" name[122,129]
    declarations[1]: Declaration[135,176] name="--JSON" name[135,141] value[143,176]
      value: SimpleBlock[143,176] value="["
        value[0]: Number[144,145] value=1 integer value[144,145]
        value[1]: Comma[145,146] value=","
        value[2]: Whitespace[146,147] value=" "
        value[3]: String[147,150] value="2" value[148,149]
        value[4]: Comma[150,151] value=","
        value[5]: Whitespace[151,152] value=" "
        value[6]: SimpleBlock[152,170] value="{"
          value[0]: String[153,160] value="three" value[154,159]
          value[1]: Colon[160,161] value=":"
          value[2]: Whitespace[161,162] value=" "
          value[3]: SimpleBlock[162,169] value="{"
            value[0]: String[163,166] value="a" value[164,165]
            value[1]: Colon[166,167] value=":"
            value[2]: Number[167,168] value=1 integer value[167,168]
        value[7]: Comma[170,171] value=","
        value[8]: Whitespace[171,172] value=" "
        value[9]: SimpleBlock[172,175] value="["
          value: Number[173,174] value=4 integer value[173,174]
    declarations[2]: Declaration[180,230] name="--javascript" name[180,192] value[194,230]
      value[0]: Function[194,208] name="function" name[194,202]
        value: Ident[203,207] value="rule"
      value[1]: Whitespace[208,209] value=" "
      value[2]: SimpleBlock[209,230] value="{"
        value[0]: Whitespace[210,211] value=" "
        value[1]: Ident[211,218] value="console"
        value[2]: Delim[218,219] value="."
        value[3]: Function[219,228] name="log" name[219,222]
          value: Ident[223,227] value="rule"
        value[4]: Whitespace[228,229] value=" "
  rules[1]: AtRule[235,340] name="supports" name[236,244] block[291,340]
    prelude[0]: Whitespace[244,245] value=" "
    prelude[1]: SimpleBlock[245,290] value="("
      value: Function[246,289] name="--element" name[246,255]
        value[0]: String[256,267] value=".minwidth" value[257,266]
        value[1]: Comma[267,268] value=","
        value[2]: Whitespace[268,269] value=" "
        value[3]: SimpleBlock[269,288] value="{"
          value[0]: Whitespace[270,271] value=" "
          value[1]: String[271,281] value="minWidth" value[272,280]
          value[2]: Colon[281,282] value=":"
          value[3]: Whitespace[282,283] value=" "
          value[4]: Number[283,286] value=300 integer value[283,286]
          value[5]: Whitespace[286,287] value=" "
    prelude[2]: Whitespace[290,291] value=" "
    rules: QualifiedRule[295,338] block[304,338]
      prelude[0]: SimpleBlock[295,303] value="["
        value: Ident[296,302] value="--self"
      prelude[1]: Whitespace[303,304] value=" "
      declarations: Declaration[310,333] name="background" name[310,320] value[322,333]
        value: Ident[322,333] value="greenyellow"
```

## prints {"mode":"beautify"}: code

```
:root {
  --empty: ;
  --JSON: [1, "2", {"three": {"a":1}}, [4]];
  --javascript: function(rule) { console.log(rule) };
}
@supports (--element(".minwidth", { "minWidth": 300 })) {
  [--self] {
    background: greenyellow;
  }
}
```

## prints {"mode":"minify"}: code

```
:root{--empty:;--JSON:[1,"2",{"three":{"a":1}},[4]];--javascript:function(rule){console.log(rule)}}@supports(--element(".minwidth",{"minWidth": 300})){[--self]{background:#adff2f}}
```

## prints {"mode":"copy"}: code

```
/*
This test is copied from `postcss@8` release note

https://github.com/postcss/postcss/releases/tag/8.0.0
*/

:root {
  --empty: ;
  --JSON: [1, "2", {"three": {"a":1}}, [4]];
  --javascript: function(rule) { console.log(rule) };
}

@supports (--element(".minwidth", { "minWidth": 300 })) {
  [--self] {
    background: greenyellow;
  }
}

```
