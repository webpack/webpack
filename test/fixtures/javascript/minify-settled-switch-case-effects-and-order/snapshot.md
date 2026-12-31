## tokenizes: tokens

```
name[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ,[13,14] name[14,15] =[15,16] num[16,17] ;[17,18] switch[18,24] ([24,25] true[25,29] )[29,30] {[30,31] case[31,35] ([35,36] name[36,42] .[42,43] name[43,47] ([47,48] string[48,55|49,54]="first" )[55,56] ,[56,57] name[57,58] ==/!=/===/!==[58,61] num[61,62] )[62,63] :[63,64] name[64,70] .[70,71] name[71,75] ([75,76] string[76,83|77,82]="match" )[83,84] ;[84,85] break[85,90] ;[90,91] case[91,95] ([95,96] name[96,102] .[102,103] name[103,107] ([107,108] string[108,115|109,114]="later" )[115,116] ,[116,117] true[117,121] )[121,122] :[122,123] name[123,129] .[129,130] name[130,134] ([134,135] string[135,140|136,139]="bad" )[140,141] }[141,142] name[142,149] .[149,150] name[150,153] ([153,154] name[154,160] .[160,161] name[161,165] ([165,166] string[166,169|167,168]="|" )[169,170] )[170,171] ;[171,172] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="let"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
    declarations[1]: VariableDeclarator[14,17]
      id: Identifier[14,15] name="i"
      init: Literal[16,17] value=1 raw="1"
  body[1]: SwitchStatement[18,142]
    discriminant: Literal[25,29] value=true raw="true"
    cases[0]: SwitchCase[31,91]
      test: SequenceExpression[36,62]
        expressions[0]: CallExpression[36,56]
          callee: MemberExpression[36,47]
            object: Identifier[36,42] name="events"
            property: Identifier[43,47] name="push"
          arguments: Literal[48,55] value="first" raw="'first'"
        expressions[1]: BinaryExpression[57,62] operator="==="
          left: Identifier[57,58] name="i"
          right: Literal[61,62] value=1 raw="1"
      consequent[0]: ExpressionStatement[64,85]
        expression: CallExpression[64,84]
          callee: MemberExpression[64,75]
            object: Identifier[64,70] name="events"
            property: Identifier[71,75] name="push"
          arguments: Literal[76,83] value="match" raw="'match'"
      consequent[1]: BreakStatement[85,91]
    cases[1]: SwitchCase[91,141]
      test: SequenceExpression[96,121]
        expressions[0]: CallExpression[96,116]
          callee: MemberExpression[96,107]
            object: Identifier[96,102] name="events"
            property: Identifier[103,107] name="push"
          arguments: Literal[108,115] value="later" raw="'later'"
        expressions[1]: Literal[117,121] value=true raw="true"
      consequent: ExpressionStatement[123,141]
        expression: CallExpression[123,141]
          callee: MemberExpression[123,134]
            object: Identifier[123,129] name="events"
            property: Identifier[130,134] name="push"
          arguments: Literal[135,140] value="bad" raw="'bad'"
  body[2]: ExpressionStatement[142,172]
    expression: CallExpression[142,171]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,170]
        callee: MemberExpression[154,165]
          object: Identifier[154,160] name="events"
          property: Identifier[161,165] name="join"
        arguments: Literal[166,169] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
let events = [], i = 1;
switch (true) {
  case events.push("first"), i === 1:
    events.push("match");
    break;
  case events.push("later"), true:
    events.push("bad");
}
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
let events=[],i=1;switch(true){case events.push("first"),i===1:events.push("match");break;case events.push("later"),true:events.push("bad")}console.log(events.join("|"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let events=[],i=1;switch(!0){case events.push(`first`),i===1:events.push(`match`);break;case events.push(`later`),!0:events.push(`bad`)}console.log(events.join(`|`));
```

## prints {"mode":"copy"}: code

```
let events=[],i=1;switch(true){case(events.push('first'),i===1):events.push('match');break;case(events.push('later'),true):events.push('bad')}console.log(events.join('|'));

```
