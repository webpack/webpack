## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] export[31,37] function[38,46] name[47,48] ([48,49] )[49,50] {[51,52] }[52,53] export[54,60] class[61,66] name[67,68] {[69,70] }[70,71] export[72,78] const[79,84] name[85,86] =[87,88] num[89,90] ,[90,91] name[92,93] =[94,95] num[96,97] ;[97,98] export[99,105] {[106,107] name[108,109] ,[109,110] name[111,112] name[113,115] name[116,117] ,[117,118] name[119,120] name[121,123] string[124,127|125,126]="e" }[128,129] ;[129,130] export[131,137] *[138,139] name[140,144] string[145,148|146,147]="x" ;[148,149] export[150,156] *[157,158] name[159,161] name[162,164] name[165,169] string[170,173|171,172]="y" ;[173,174] export[175,181] {[182,183] name[184,185] }[186,187] name[188,192] string[193,196|194,195]="z" ;[196,197] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,30]
    declaration: FunctionDeclaration[15,30]
      id: Identifier[24,25] name="f"
      body: BlockStatement[28,30]
  body[1]: ExportNamedDeclaration[31,53]
    declaration: FunctionDeclaration[38,53]
      id: Identifier[47,48] name="g"
      body: BlockStatement[51,53]
  body[2]: ExportNamedDeclaration[54,71]
    declaration: ClassDeclaration[61,71]
      id: Identifier[67,68] name="C"
      body: ClassBody[69,71]
  body[3]: ExportNamedDeclaration[72,98]
    declaration: VariableDeclaration[79,98] kind="const"
      declarations[0]: VariableDeclarator[85,90]
        id: Identifier[85,86] name="a"
        init: Literal[89,90] value=1 raw="1"
      declarations[1]: VariableDeclarator[92,97]
        id: Identifier[92,93] name="b"
        init: Literal[96,97] value=2 raw="2"
  body[4]: ExportNamedDeclaration[99,130]
    specifiers[0]: ExportSpecifier[108,109]
      local: Identifier[108,109] name="a"
      exported: Identifier[108,109] name="a"
    specifiers[1]: ExportSpecifier[111,117]
      local: Identifier[111,112] name="b"
      exported: Identifier[116,117] name="c"
    specifiers[2]: ExportSpecifier[119,127]
      local: Identifier[119,120] name="d"
      exported: Literal[124,127] value="e" raw="'e'"
  body[5]: ExportAllDeclaration[131,149]
    source: Literal[145,148] value="x" raw="'x'"
  body[6]: ExportAllDeclaration[150,174]
    exported: Identifier[162,164] name="ns"
    source: Literal[170,173] value="y" raw="'y'"
  body[7]: ExportNamedDeclaration[175,197]
    specifiers: ExportSpecifier[184,185]
      local: Identifier[184,185] name="f"
      exported: Identifier[184,185] name="f"
    source: Literal[193,196] value="z" raw="'z'"
```

## parses: errors

```
warning[108,109]:duplicate-export warning[119,120]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'a' (1:108)
```
