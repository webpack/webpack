## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,13] )[13,14] {[15,16] default[17,24] :[24,25] ;[26,27] }[28,29] switch[30,36] ([37,38] name[38,43] )[43,44] {[45,46] case[47,51] num[52,53] :[53,54] ;[55,56] default[57,64] :[64,65] ;[66,67] case[68,72] num[73,74] :[74,75] name[76,80] ([80,81] )[81,82] ;[82,83] }[84,85] if[86,88] ([89,90] name[90,95] )[95,96] ;[97,98] else[99,103] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: SwitchStatement[0,29]
    discriminant: Identifier[8,13] name="value"
    cases: SwitchCase[17,27]
      consequent: EmptyStatement[26,27]
  body[1]: SwitchStatement[30,85]
    discriminant: Identifier[38,43] name="value"
    cases[0]: SwitchCase[47,56]
      test: Literal[52,53] value=1 raw="1"
      consequent: EmptyStatement[55,56]
    cases[1]: SwitchCase[57,67]
      consequent: EmptyStatement[66,67]
    cases[2]: SwitchCase[68,83]
      test: Literal[73,74] value=2 raw="2"
      consequent: ExpressionStatement[76,83]
        expression: CallExpression[76,82]
          callee: Identifier[76,80] name="last"
  body[2]: IfStatement[86,105]
    test: Identifier[90,95] name="value"
    consequent: EmptyStatement[97,98]
    alternate: EmptyStatement[104,105]
```

## prints {"mode":"beautify"}: code

```
switch (value) {
  default:
    ;
}
switch (value) {
  case 1:
    ;
  default:
    ;
  case 2:
    last();
}
if (value) ; else ;
```

## prints {"mode":"minify"}: code

```
switch(value){default:;}switch(value){case 1:;default:;case 2:last()}if(value);else;
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
switch(value){default:;}switch(value){case 1:;default:;case 2:last()}if(value);else;
```

## prints {"mode":"copy"}: code

```
switch (value) { default: ; }
switch (value) { case 1: ; default: ; case 2: last(); }
if (value) ; else ;

```
