## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[15,19] num[20,22] :[22,23] var[28,31] name[32,33] =[34,35] name[36,37] .[37,38] name[38,39] ;[39,40] ([45,46] name[46,47] .[47,48] name[48,49] _=[50,52] name[53,55] ([55,56] name[56,57] .[57,58] name[58,59] )[59,60] )[60,61] ,[61,62] name[63,64] ([64,65] name[65,66] ,[66,67] name[68,69] .[69,70] name[70,71] ,[71,72] num[73,74] )[74,75] ;[75,76] }[77,78] var[80,83] name[84,85] =[86,87] name[88,89] .[89,90] name[90,91] ;[91,92] ([93,94] name[94,95] .[95,96] name[96,97] _=[98,100] name[101,103] ([103,104] name[104,105] .[105,106] name[106,107] )[107,108] )[108,109] ,[109,110] name[111,112] ([112,113] name[113,114] ,[114,115] name[116,117] .[117,118] name[118,119] ,[119,120] num[121,122] )[122,123] ;[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body[0]: SwitchStatement[0,78]
    discriminant: Identifier[8,9] name="n"
    cases: SwitchCase[15,76]
      test: Literal[20,22] value=11 raw="11"
      consequent[0]: VariableDeclaration[28,40] kind="var"
        declarations: VariableDeclarator[32,39]
          id: Identifier[32,33] name="c"
          init: MemberExpression[36,39]
            object: Identifier[36,37] name="a"
            property: Identifier[38,39] name="e"
      consequent[1]: ExpressionStatement[45,76]
        expression: SequenceExpression[45,75]
          expressions[0]: AssignmentExpression[46,60] operator="+="
            left: MemberExpression[46,49]
              object: Identifier[46,47] name="i"
              property: Identifier[48,49] name="a"
            right: CallExpression[53,60]
              callee: Identifier[53,55] name="Ga"
              arguments: MemberExpression[56,59]
                object: Identifier[56,57] name="c"
                property: Identifier[58,59] name="e"
          expressions[1]: CallExpression[63,75]
            callee: Identifier[63,64] name="F"
            arguments[0]: Identifier[65,66] name="i"
            arguments[1]: MemberExpression[68,71]
              object: Identifier[68,69] name="c"
              property: Identifier[70,71] name="i"
            arguments[2]: Literal[73,74] value=0 raw="0"
  body[1]: VariableDeclaration[80,92] kind="var"
    declarations: VariableDeclarator[84,91]
      id: Identifier[84,85] name="c"
      init: MemberExpression[88,91]
        object: Identifier[88,89] name="a"
        property: Identifier[90,91] name="e"
  body[2]: ExpressionStatement[93,124]
    expression: SequenceExpression[93,123]
      expressions[0]: AssignmentExpression[94,108] operator="+="
        left: MemberExpression[94,97]
          object: Identifier[94,95] name="i"
          property: Identifier[96,97] name="a"
        right: CallExpression[101,108]
          callee: Identifier[101,103] name="Ga"
          arguments: MemberExpression[104,107]
            object: Identifier[104,105] name="c"
            property: Identifier[106,107] name="e"
      expressions[1]: CallExpression[111,123]
        callee: Identifier[111,112] name="F"
        arguments[0]: Identifier[113,114] name="i"
        arguments[1]: MemberExpression[116,119]
          object: Identifier[116,117] name="c"
          property: Identifier[118,119] name="i"
        arguments[2]: Literal[121,122] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
switch (n) {
  case 11:
    var c = a.e;
    i.a += Ga(c.e), F(i, c.i, 0);
}

var c = a.e;
i.a += Ga(c.e), F(i, c.i, 0);
```

## prints {"mode":"minify"}: code

```
switch(n){case 11:var c=a.e;i.a+=Ga(c.e),F(i,c.i,0)}var c=a.e;i.a+=Ga(c.e),F(i,c.i,0);
```

## prints {"mode":"copy"}: code

```
switch (n) {
  case 11:
    var c = a.e;
    (i.a += Ga(c.e)), F(i, c.i, 0);
}

var c = a.e;
(i.a += Ga(c.e)), F(i, c.i, 0);

```
