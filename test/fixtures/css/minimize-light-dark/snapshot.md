## tokenizes: tokens

```
comment[0,109|2,107|0,2]/* whitespace[109,111] comment[111,177|113,175|111,113]/* whitespace[177,178] ident[178,182] whitespace[182,183] left-curly-bracket[183,184] whitespace[184,185] ident[185,197] colon[197,198] whitespace[198,199] ident[199,204] whitespace[204,205] ident[205,209] whitespace[209,210] right-curly-bracket[210,211] whitespace[211,212] comment[212,260|214,258|212,214]/* whitespace[260,261] ident[261,265] left-square-bracket[265,266] ident[266,276] delim[276,277] string[277,284|278,283] right-square-bracket[284,285] whitespace[285,286] left-curly-bracket[286,287] whitespace[287,288] ident[288,300] colon[300,301] whitespace[301,302] ident[302,307] whitespace[307,308] right-curly-bracket[308,309] whitespace[309,310] ident[310,314] left-square-bracket[314,315] ident[315,325] delim[325,326] string[326,332|327,331] right-square-bracket[332,333] whitespace[333,334] left-curly-bracket[334,335] whitespace[335,336] ident[336,348] colon[348,349] whitespace[349,350] ident[350,354] whitespace[354,355] right-curly-bracket[355,356] whitespace[356,357] comment[357,413|359,411|357,359]/* whitespace[413,414] ident[414,420] whitespace[420,421] left-curly-bracket[421,422] whitespace[422,423] ident[423,433] colon[433,434] whitespace[434,435] function[435,446|435,445] hash[446,450|447,450]# comma[450,451] whitespace[451,452] hash[452,456|453,456] right-parenthesis[456,457] whitespace[457,458] right-curly-bracket[458,459] whitespace[459,460] end=460
```

## parses: tree

```
Stylesheet[109,460]
  rules[0]: QualifiedRule[178,211] block[183,211]
    prelude[0]: Ident[178,182] value="html"
    prelude[1]: Whitespace[182,183] value=" "
    declarations: Declaration[185,210] name="color-scheme" name[185,197] value[199,209]
      value[0]: Ident[199,204] value="light"
      value[1]: Whitespace[204,205] value=" "
      value[2]: Ident[205,209] value="dark"
  rules[1]: QualifiedRule[261,309] block[286,309]
    prelude[0]: Ident[261,265] value="html"
    prelude[1]: SimpleBlock[265,285] value="["
      value[0]: Ident[266,276] value="data-theme"
      value[1]: Delim[276,277] value="="
      value[2]: String[277,284] value="light" value[278,283]
    prelude[2]: Whitespace[285,286] value=" "
    declarations: Declaration[288,308] name="color-scheme" name[288,300] value[302,307]
      value: Ident[302,307] value="light"
  rules[2]: QualifiedRule[310,356] block[334,356]
    prelude[0]: Ident[310,314] value="html"
    prelude[1]: SimpleBlock[314,333] value="["
      value[0]: Ident[315,325] value="data-theme"
      value[1]: Delim[325,326] value="="
      value[2]: String[326,332] value="dark" value[327,331]
    prelude[2]: Whitespace[333,334] value=" "
    declarations: Declaration[336,355] name="color-scheme" name[336,348] value[350,354]
      value: Ident[350,354] value="dark"
  rules[3]: QualifiedRule[414,459] block[421,459]
    prelude[0]: Ident[414,420] value="button"
    prelude[1]: Whitespace[420,421] value=" "
    declarations: Declaration[423,458] name="background" name[423,433] value[435,457]
      value: Function[435,457] name="light-dark" name[435,445]
        value[0]: Hash[446,450] value="aaa" id name[447,450]
        value[1]: Comma[450,451] value=","
        value[2]: Whitespace[451,452] value=" "
        value[3]: Hash[452,456] value="444" name[453,456]
```

## prints {"mode":"beautify"}: code

```
/* Chrome 100 reads `:where()` and no `light-dark()`, which is the window the
   pair below is written in. */

/*! the rule that hands the choice to the user's own preference */
html {
  color-scheme: light dark;
}
/*! ...and the two that answer for themselves */
html[data-theme="light"] {
  color-scheme: light;
}
html[data-theme="dark"] {
  color-scheme: dark;
}
/*! the call, written as the pair the scheme switches */
button {
  background: light-dark(#aaa, #444);
}

```

## prints {"mode":"minify"}: code

```
/*! the rule that hands the choice to the user's own preference */html{color-scheme:light dark}/*! ...and the two that answer for themselves */html[data-theme=light]{color-scheme:light}html[data-theme=dark]{color-scheme:dark}/*! the call, written as the pair the scheme switches */button{background:light-dark(#aaa,#444)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
/*! the rule that hands the choice to the user's own preference */html{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){html{--webpack-light:;--webpack-dark:initial}}/*! ...and the two that answer for themselves */html[data-theme=light]{color-scheme:light;--webpack-light:initial;--webpack-dark:}html[data-theme=dark]{color-scheme:dark;--webpack-light:;--webpack-dark:initial}/*! the call, written as the pair the scheme switches */button{background:var(--webpack-light,#aaa)var(--webpack-dark,#444)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
/* Chrome 100 reads `:where()` and no `light-dark()`, which is the window the
   pair below is written in. */

/*! the rule that hands the choice to the user's own preference */
html { color-scheme: light dark }
/*! ...and the two that answer for themselves */
html[data-theme="light"] { color-scheme: light }
html[data-theme="dark"] { color-scheme: dark }
/*! the call, written as the pair the scheme switches */
button { background: light-dark(#aaa, #444) }

```
