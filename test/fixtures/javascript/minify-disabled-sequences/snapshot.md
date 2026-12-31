## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,19|13,18]="first" )[19,20] ;[20,21] name[22,29] .[29,30] name[30,33] ([33,34] string[34,42|35,41]="second" )[42,43] ;[43,44] switch[45,51] ([52,53] name[53,57] .[57,58] name[58,61] ([61,62] )[62,63] )[63,64] {[65,66] case[68,72] num[73,74] :[74,75] name[76,83] .[83,84] name[84,87] ([87,88] string[88,94|89,93]="zero" )[94,95] ;[95,96] name[97,104] .[104,105] name[105,108] ([108,109] string[109,116|110,115]="again" )[116,117] ;[117,118] break[119,124] ;[124,125] case[127,131] num[132,133] :[133,134] name[135,142] .[142,143] name[143,146] ([146,147] string[147,152|148,151]="one" )[152,153] ;[153,154] name[155,162] .[162,163] name[163,166] ([166,167] string[167,173|168,172]="last" )[173,174] ;[174,175] break[176,181] ;[181,182] default[184,191] :[191,192] name[193,200] .[200,201] name[201,204] ([204,205] string[205,214|206,213]="default" )[214,215] ;[215,216] name[217,224] .[224,225] name[225,228] ([228,229] string[229,235|230,234]="done" )[235,236] ;[236,237] }[238,239] end=240
```

## parses: tree

```
Program[0,240] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,19] value="first" raw="\"first\""
  body[1]: ExpressionStatement[22,44]
    expression: CallExpression[22,43]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments: Literal[34,42] value="second" raw="\"second\""
  body[2]: SwitchStatement[45,239]
    discriminant: CallExpression[53,63]
      callee: MemberExpression[53,61]
        object: Identifier[53,57] name="Date"
        property: Identifier[58,61] name="now"
    cases[0]: SwitchCase[68,125]
      test: Literal[73,74] value=0 raw="0"
      consequent[0]: ExpressionStatement[76,96]
        expression: CallExpression[76,95]
          callee: MemberExpression[76,87]
            object: Identifier[76,83] name="console"
            property: Identifier[84,87] name="log"
          arguments: Literal[88,94] value="zero" raw="\"zero\""
      consequent[1]: ExpressionStatement[97,118]
        expression: CallExpression[97,117]
          callee: MemberExpression[97,108]
            object: Identifier[97,104] name="console"
            property: Identifier[105,108] name="log"
          arguments: Literal[109,116] value="again" raw="\"again\""
      consequent[2]: BreakStatement[119,125]
    cases[1]: SwitchCase[127,182]
      test: Literal[132,133] value=1 raw="1"
      consequent[0]: ExpressionStatement[135,154]
        expression: CallExpression[135,153]
          callee: MemberExpression[135,146]
            object: Identifier[135,142] name="console"
            property: Identifier[143,146] name="log"
          arguments: Literal[147,152] value="one" raw="\"one\""
      consequent[1]: ExpressionStatement[155,175]
        expression: CallExpression[155,174]
          callee: MemberExpression[155,166]
            object: Identifier[155,162] name="console"
            property: Identifier[163,166] name="log"
          arguments: Literal[167,173] value="last" raw="\"last\""
      consequent[2]: BreakStatement[176,182]
    cases[2]: SwitchCase[184,237]
      consequent[0]: ExpressionStatement[193,216]
        expression: CallExpression[193,215]
          callee: MemberExpression[193,204]
            object: Identifier[193,200] name="console"
            property: Identifier[201,204] name="log"
          arguments: Literal[205,214] value="default" raw="\"default\""
      consequent[1]: ExpressionStatement[217,237]
        expression: CallExpression[217,236]
          callee: MemberExpression[217,228]
            object: Identifier[217,224] name="console"
            property: Identifier[225,228] name="log"
          arguments: Literal[229,235] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
console.log("first");
console.log("second");
switch (Date.now()) {
  case 0:
    console.log("zero");
    console.log("again");
    break;
  case 1:
    console.log("one");
    console.log("last");
    break;
  default:
    console.log("default");
    console.log("done");
}
```

## prints {"mode":"minify"}: code

```
console.log("first");console.log("second");switch(Date.now()){case 0:console.log("zero");console.log("again");break;case 1:console.log("one");console.log("last");break;default:console.log("default");console.log("done")}
```

## prints {"mode":"minify","compress":{"sequences":false},"mangle":false}: code

```
console.log("first");console.log("second");switch(Date.now()){case 0:console.log("zero");console.log("again");break;case 1:console.log("one");console.log("last");break;default:console.log("default");console.log("done")}
```

## prints {"mode":"minify","compress":{"sequences":0},"mangle":false}: code

```
console.log("first");console.log("second");switch(Date.now()){case 0:console.log("zero");console.log("again");break;case 1:console.log("one");console.log("last");break;default:console.log("default");console.log("done")}
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false}: code

```
console.log("first");console.log("second");switch(Date.now()){case 0:console.log("zero");console.log("again");break;case 1:console.log("one");console.log("last");break;default:console.log("default");console.log("done")}
```

## prints {"mode":"minify","compress":{"defaults":false,"sequences":true},"mangle":false}: code

```
console.log("first"),console.log("second");switch(Date.now()){case 0:console.log("zero"),console.log("again");break;case 1:console.log("one"),console.log("last");break;default:console.log("default"),console.log("done")}
```

## prints {"mode":"minify","compress":{"sequences":true},"mangle":false}: code

```
console.log("first"),console.log("second");switch(Date.now()){case 0:console.log("zero"),console.log("again");break;case 1:console.log("one"),console.log("last");break;default:console.log("default"),console.log("done")}
```

## prints {"mode":"copy"}: code

```
console.log("first");
console.log("second");
switch (Date.now()) {
 case 0: console.log("zero"); console.log("again"); break;
 case 1: console.log("one"); console.log("last"); break;
 default: console.log("default"); console.log("done");
}

```
