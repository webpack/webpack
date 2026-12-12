## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,18]="of" name[19,21] name[22,23] )[23,24] ;[24,25] for[26,29] ([30,31] name[31,36] name[37,38] name[39,41] name[42,43] )[43,44] ;[44,45] for[46,49] ([50,51] name[51,56] name[57,58] name[59,61] name[62,69]="of" )[69,70] ;[70,71] for[72,75] ([76,77] name[77,82] name[83,90]="of" name[91,93] name[94,101]="of" )[101,102] ;[102,103] for[104,107] ([108,109] name[109,114] name[115,122]="of" name[123,125] name[126,133]="of" )[133,134] ;[134,135] for[136,139] ([140,141] name[141,146] name[147,154]="of" name[155,157] name[158,165]="of" )[165,166] ;[166,167] end=168
```

## parses: tree

```
Program[0,168] sourceType="module"
  body[0]: ForOfStatement[0,25]
    left: VariableDeclaration[5,18] kind="using"
      declarations: VariableDeclarator[11,18]
        id: Identifier[11,18] name="of"
    right: Identifier[22,23] name="y"
    body: EmptyStatement[24,25]
  body[1]: ForOfStatement[26,45]
    left: VariableDeclaration[31,38] kind="using"
      declarations: VariableDeclarator[37,38]
        id: Identifier[37,38] name="x"
    right: Identifier[42,43] name="y"
    body: EmptyStatement[44,45]
  body[2]: ForOfStatement[46,71]
    left: VariableDeclaration[51,58] kind="using"
      declarations: VariableDeclarator[57,58]
        id: Identifier[57,58] name="x"
    right: Identifier[62,69] name="of"
    body: EmptyStatement[70,71]
  body[3]: ForOfStatement[72,103]
    left: VariableDeclaration[77,90] kind="using"
      declarations: VariableDeclarator[83,90]
        id: Identifier[83,90] name="of"
    right: Identifier[94,101] name="of"
    body: EmptyStatement[102,103]
  body[4]: ForOfStatement[104,135]
    left: VariableDeclaration[109,122] kind="using"
      declarations: VariableDeclarator[115,122]
        id: Identifier[115,122] name="of"
    right: Identifier[126,133] name="of"
    body: EmptyStatement[134,135]
  body[5]: ForOfStatement[136,167]
    left: VariableDeclaration[141,154] kind="using"
      declarations: VariableDeclarator[147,154]
        id: Identifier[147,154] name="of"
    right: Identifier[158,165] name="of"
    body: EmptyStatement[166,167]
```

## prints {"mode":"beautify"}: code

```
for (using o\u0066 of y) ;
for (using x of y) ;
for (using x of of) ;
for (using o\u0066 of of) ;
for (using o\u0066 of of) ;
for (using o\u0066 of of) ;
```

## prints {"mode":"minify"}: code

```
for(using o\u0066 of y);for(using x of y);for(using x of of);for(using o\u0066 of of);for(using o\u0066 of of);for(using o\u0066 of of);
```

## prints {"mode":"copy"}: code

```
for (using \u{6f}f of y);
for (using x of y);
for (using x of \u006ff);
for (using \u006ff of \u006ff);
for (using \u006ff of o\u0066);
for (using o\u0066 of o\u0066);

```
