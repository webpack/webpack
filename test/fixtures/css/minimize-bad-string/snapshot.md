## tokenizes: tokens

```
comment[0,157|2,155|0,2]/* whitespace[157,159] delim[159,160] ident[160,162] colon[162,163] colon[163,164] ident[164,170] whitespace[170,171] left-curly-bracket[171,172] whitespace[172,174] ident[174,181] colon[181,182] whitespace[182,183] warning[187,188]:newline-in-string bad-string[183,187|184,187] whitespace[187,188] ident[188,189] warning[191,192]:newline-in-string bad-string[189,191|190,191] whitespace[191,193] ident[193,198] colon[198,199] whitespace[199,200] ident[200,203] semicolon[203,204] whitespace[204,205] right-curly-bracket[205,206] whitespace[206,208] delim[208,209] ident[209,211] colon[211,212] colon[212,213] ident[213,218] whitespace[218,219] left-curly-bracket[219,220] whitespace[220,221] ident[221,228] colon[228,229] whitespace[229,230] warning[234,235]:newline-in-string bad-string[230,234|231,234] whitespace[234,235] right-curly-bracket[235,236] whitespace[236,238] delim[238,239] ident[239,241] whitespace[241,242] left-curly-bracket[242,243] whitespace[243,244] ident[244,254] colon[254,255] whitespace[255,256] function[256,260|256,259] warning[261,262]:newline-in-string bad-string[260,261|261,261] whitespace[261,262] right-parenthesis[262,263] whitespace[263,264] right-curly-bracket[264,265] whitespace[265,267] delim[267,268] ident[268,270] whitespace[270,271] left-curly-bracket[271,272] whitespace[272,273] ident[273,278] colon[278,279] whitespace[279,280] ident[280,285] semicolon[285,286] whitespace[286,287] right-curly-bracket[287,288] whitespace[288,289] end=289
```

## parses: tree

```
Stylesheet[157,289]
  rules[0]: QualifiedRule[159,206] block[171,206]
    prelude[0]: Delim[159,160] value="."
    prelude[1]: Ident[160,162] value="t1"
    prelude[2]: Colon[162,163] value=":"
    prelude[3]: Colon[163,164] value=":"
    prelude[4]: Ident[164,170] value="before"
    prelude[5]: Whitespace[170,171] value=" "
    declarations: Declaration[174,203] name="content" name[174,181] value[183,203]
      value[0]: BadString[183,187] value="\"tes" value[184,187]
      value[1]: Whitespace[187,188] value="\n"
      value[2]: Ident[188,189] value="t"
      value[3]: BadString[189,191] value="\";" value[190,191]
      value[4]: Whitespace[191,193] value="\n\t"
      value[5]: Ident[193,198] value="color"
      value[6]: Colon[198,199] value=":"
      value[7]: Whitespace[199,200] value=" "
      value[8]: Ident[200,203] value="red"
  rules[1]: QualifiedRule[208,236] block[219,236]
    prelude[0]: Delim[208,209] value="."
    prelude[1]: Ident[209,211] value="t2"
    prelude[2]: Colon[211,212] value=":"
    prelude[3]: Colon[212,213] value=":"
    prelude[4]: Ident[213,218] value="after"
    prelude[5]: Whitespace[218,219] value=" "
    declarations: Declaration[221,235] name="content" name[221,228] value[230,234]
      value: BadString[230,234] value="\"x\"" value[231,234]
  rules[2]: QualifiedRule[238,265] block[242,265]
    prelude[0]: Delim[238,239] value="."
    prelude[1]: Ident[239,241] value="t3"
    prelude[2]: Whitespace[241,242] value=" "
    declarations: Declaration[244,264] name="background" name[244,254] value[256,263]
      value: Function[256,263] name="url" name[256,259]
        value[0]: BadString[260,261] value="\"" value[261,261]
        value[1]: Whitespace[261,262] value="\n"
  rules[3]: QualifiedRule[267,288] block[271,288]
    prelude[0]: Delim[267,268] value="."
    prelude[1]: Ident[268,270] value="ok"
    prelude[2]: Whitespace[270,271] value=" "
    declarations: Declaration[273,285] name="color" name[273,278] value[280,285]
      value: Ident[280,285] value="green"
```

## parses: errors

```
warning[187,188]:newline-in-string warning[191,192]:newline-in-string warning[234,235]:newline-in-string warning[261,262]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
/* A newline ends a string as a bad-string token, so each declaration below is
   invalid and an engine drops it. Collapsing that newline would revive it. */

.t1::before {
  content: "tes
 t";
 color: red;
}

.t2::after {
  content: "x\"
;
}

.t3 {
  background: url("
);
}

.ok {
  color: green;
}

```

## prints {"mode":"minify"}: code

```
.t1:before{content:"tes
t";
color:red}.t2:after{content:"x\"
}.t3{background:url("
)}.ok{color:green}
```

## prints {"mode":"copy"}: code

```
/* A newline ends a string as a bad-string token, so each declaration below is
   invalid and an engine drops it. Collapsing that newline would revive it. */

.t1::before {
	content: "tes
t";
	color: red;
}

.t2::after { content: "x\"
}

.t3 { background: url("
) }

.ok { color: green; }

```
