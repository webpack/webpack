## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] semicolon[12,13] whitespace[13,14] ident[14,25] colon[25,26] whitespace[26,27] semicolon[27,28] whitespace[28,29] ident[29,41] colon[41,42] whitespace[42,44] semicolon[44,45] whitespace[45,46] ident[46,57] colon[57,58] delim[58,59] ident[59,68] semicolon[68,69] whitespace[69,70] ident[70,87] colon[87,88] whitespace[88,89] delim[89,90] ident[90,99] semicolon[99,100] whitespace[100,101] ident[101,119] colon[119,120] whitespace[120,123] delim[123,124] ident[124,133] semicolon[133,134] whitespace[134,135] ident[135,144] colon[144,145] comment[145,155|147,153|145,147]/* semicolon[155,156] whitespace[156,157] ident[157,173] colon[173,174] whitespace[174,176] comment[176,186|178,184|176,178]/* whitespace[186,188] semicolon[188,189] whitespace[189,190] ident[190,209] colon[209,210] whitespace[210,211] comment[211,223|213,221|211,213]/* whitespace[223,224] delim[224,225] whitespace[225,226] comment[226,238|228,236|226,228]/* whitespace[238,239] ident[239,248] whitespace[248,249] comment[249,260|251,258|249,251]/* semicolon[260,261] whitespace[261,262] ident[262,271] colon[271,272] whitespace[272,273] string[273,278|274,277] whitespace[278,280] function[280,284|280,283] whitespace[284,285] ident[285,288] whitespace[288,289] comma[289,290] whitespace[290,291] ident[291,294] whitespace[294,295] right-parenthesis[295,296] semicolon[296,297] whitespace[297,298] right-curly-bracket[298,299] whitespace[299,300] end=300
```

## parses: tree

```
Stylesheet[0,300]
  rules: QualifiedRule[0,299] block[2,299]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--empty" name[4,11]
    declarations[1]: Declaration[14,27] name="--one-space" name[14,25]
    declarations[2]: Declaration[29,44] name="--two-spaces" name[29,41]
    declarations[3]: Declaration[46,68] name="--important" important name[46,57]
    declarations[4]: Declaration[70,99] name="--important-space" important name[70,87]
    declarations[5]: Declaration[101,133] name="--important-spaces" important name[101,119]
    declarations[6]: Declaration[135,155] name="--comment" name[135,144]
    declarations[7]: Declaration[157,188] name="--comment-spaces" name[157,173]
    declarations[8]: Declaration[190,260] name="--comment-important" important name[190,209]
    declarations[9]: Declaration[262,296] name="--payload" name[262,271] value[273,296]
      value[0]: String[273,278] value="a:b" value[274,277]
      value[1]: Whitespace[278,280] value="  "
      value[2]: Function[280,296] name="var" name[280,283]
        value[0]: Whitespace[284,285] value=" "
        value[1]: Ident[285,288] value="--x"
        value[2]: Whitespace[288,289] value=" "
        value[3]: Comma[289,290] value=","
        value[4]: Whitespace[290,291] value=" "
        value[5]: Ident[291,294] value="RED"
        value[6]: Whitespace[294,295] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  --empty:;
  --one-space: ;
  --two-spaces:  ;
  --important:!important;
  --important-space: !important;
  --important-spaces:   !important;
  --comment: /* note */;
  --comment-spaces: /* note */  ;
  --comment-important: /* before */ ! /* inside */ important /* after */;
  --payload: "a:b"  var(--x, RED);
}

```

## prints {"mode":"minify"}: code

```
a{--empty:;--one-space:;--two-spaces:;--important:!important;--important-space:!important;--important-spaces:!important;--comment:;--comment-spaces:;--comment-important:!important;--payload:"a:b" var(--x,RED)}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    --empty:;
    --one-space: ;
    --two-spaces:  ;
    --important:!important;
    --important-space: !important;
    --important-spaces:   !important;
    --comment: /* note */;
    --comment-spaces: /* note */  ;
    --comment-important: /* before */ ! /* inside */ important /* after */;
    --payload: "a:b"  var(--x, RED);
}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a {
  --empty:;
  --one-space: ;
  --two-spaces:  ;
  --important:!important;
  --important-space: !important;
  --important-spaces:   !important;
  --comment: ;
  --comment-spaces: ;
  --comment-important:  !important;
  --payload: "a:b"  var(--x, RED);
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{--empty:;--one-space:;--two-spaces:;--important:!important;--important-space:!important;--important-spaces:!important;--comment:;--comment-spaces:;--comment-important:!important;--payload:"a:b" var(--x,RED)}
```

## prints {"mode":"copy"}: code

```
a {
--empty:;
--one-space: ;
--two-spaces:  ;
--important:!important;
--important-space: !important;
--important-spaces:   !important;
--comment:/* note */;
--comment-spaces:  /* note */  ;
--comment-important: /* before */ ! /* inside */ important /* after */;
--payload: "a:b"  var( --x , RED );
}

```
