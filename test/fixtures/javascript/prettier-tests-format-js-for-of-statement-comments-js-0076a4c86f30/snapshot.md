## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] comment[7,13|9,11|7,9]/* in[14,16] comment[17,21|19,21|17,19]// name[22,23] )[23,24] comment[25,29|27,29|25,27]// ;[30,31] for[33,36] ([37,38] name[38,39] in[40,42] comment[43,49|45,47|43,45]/* comment[50,54|52,54|50,52]// name[55,56] )[56,57] ;[57,58] comment[59,63|61,63|59,61]// for[65,68] ([69,70] name[70,71] comment[72,78|74,76|72,74]/* in[79,81] name[82,83] )[83,84] ;[84,85] comment[86,95|88,95|86,88]// for[97,100] ([101,102] name[102,103] comment[104,108|106,108|104,106]// in[109,111] name[112,113] )[113,114] ;[114,115] for[117,120] ([120,121] name[121,122] in[123,125] comment[126,130|128,130|126,128]// name[131,132] )[132,133] ;[133,134] for[136,139] ([140,141] name[141,142] comment[143,149|145,147|143,145]/* name[150,152] comment[153,157|155,157|153,155]// name[158,159] )[159,160] comment[161,165|163,165|161,163]// ;[166,167] for[169,172] ([173,174] name[174,175] name[176,178] comment[179,185|181,183|179,181]/* comment[186,190|188,190|186,188]// name[191,192] )[192,193] ;[193,194] comment[195,199|197,199|195,197]// for[201,204] ([205,206] name[206,207] comment[208,214|210,212|208,210]/* name[215,217] name[218,219] )[219,220] ;[220,221] comment[222,231|224,231|222,224]// for[233,236] ([237,238] name[238,239] comment[240,244|242,244|240,242]// name[245,247] name[248,249] )[249,250] ;[250,251] for[253,256] ([256,257] name[257,258] name[259,261] comment[262,267|264,267|262,264]// name[268,269] )[269,270] ;[270,271] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: ForInStatement[0,31]
    left: Identifier[5,6] name="x"
    right: Identifier[22,23] name="y"
    body: EmptyStatement[30,31]
  body[1]: ForInStatement[33,58]
    left: Identifier[38,39] name="x"
    right: Identifier[55,56] name="y"
    body: EmptyStatement[57,58]
  body[2]: ForInStatement[65,85]
    left: Identifier[70,71] name="x"
    right: Identifier[82,83] name="y"
    body: EmptyStatement[84,85]
  body[3]: ForInStatement[97,115]
    left: Identifier[102,103] name="x"
    right: Identifier[112,113] name="y"
    body: EmptyStatement[114,115]
  body[4]: ForInStatement[117,134]
    left: Identifier[121,122] name="x"
    right: Identifier[131,132] name="y"
    body: EmptyStatement[133,134]
  body[5]: ForOfStatement[136,167]
    left: Identifier[141,142] name="x"
    right: Identifier[158,159] name="y"
    body: EmptyStatement[166,167]
  body[6]: ForOfStatement[169,194]
    left: Identifier[174,175] name="x"
    right: Identifier[191,192] name="y"
    body: EmptyStatement[193,194]
  body[7]: ForOfStatement[201,221]
    left: Identifier[206,207] name="x"
    right: Identifier[218,219] name="y"
    body: EmptyStatement[220,221]
  body[8]: ForOfStatement[233,251]
    left: Identifier[238,239] name="x"
    right: Identifier[248,249] name="y"
    body: EmptyStatement[250,251]
  body[9]: ForOfStatement[253,271]
    left: Identifier[257,258] name="x"
    right: Identifier[268,269] name="y"
    body: EmptyStatement[270,271]
```

## prints {"mode":"beautify"}: code

```
for (x in y) ;

for (x in y) ;
for (x in y) ;
for (x in y) ;

for (x in y) ;

for (x of y) ;

for (x of y) ;
for (x of y) ;
for (x of y) ;

for (x of y) ;
```

## prints {"mode":"minify"}: code

```
for(x in y);for(x in y);for(x in y);for(x in y);for(x in y);for(x of y);for(x of y);for(x of y);for(x of y);for(x of y);
```

## prints {"mode":"copy"}: code

```
for (x
/*1a*/
in //1b
y) //1c
;

for (x in /*2a*/ //2b
y); //2c

for (x /*3a*/ in y); //3b //3c

for (x
//4a
in y);

for(x in
//5a
y);

for (x
/*6a*/
of //6b
y) //6c
;

for (x of /*7a*/ //7b
y); //7c

for (x /*8a*/ of y); //8b //8c

for (x
//9a
of y);

for(x of
//10a
y);

```
