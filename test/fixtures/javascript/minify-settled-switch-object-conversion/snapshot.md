## tokenizes: tokens

```
name[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] name[14,17] name[18,19] =[19,20] {[20,21] name[21,28] ([28,29] )[29,30] {[30,31] name[31,37] .[37,38] name[38,42] ([42,43] string[43,52|44,51]="valueOf" )[52,53] ;[53,54] return[54,60] num[61,62] }[62,63] }[63,64] ;[64,65] switch[65,71] ([71,72] true[72,76] )[76,77] {[77,78] case[78,82] name[83,84] ==/!=/===/!==[84,86] num[86,87] :[87,88] name[88,94] .[94,95] name[95,99] ([99,100] string[100,105|101,104]="bad" )[105,106] ;[106,107] break[107,112] ;[112,113] case[113,117] name[118,119] ==/!=/===/!==[119,121] num[121,122] :[122,123] name[123,129] .[129,130] name[130,134] ([134,135] string[135,142|136,141]="match" )[142,143] }[143,144] name[144,151] .[151,152] name[152,155] ([155,156] name[156,162] .[162,163] name[163,167] ([167,168] string[168,171|169,170]="|" )[171,172] )[172,173] ;[173,174] end=175
```

## parses: tree

```
Program[0,175] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: VariableDeclaration[14,65] kind="let"
    declarations: VariableDeclarator[18,64]
      id: Identifier[18,19] name="i"
      init: ObjectExpression[20,64]
        properties: Property[21,63] method kind="init"
          key: Identifier[21,28] name="valueOf"
          value: FunctionExpression[28,63]
            body: BlockStatement[30,63]
              body[0]: ExpressionStatement[31,54]
                expression: CallExpression[31,53]
                  callee: MemberExpression[31,42]
                    object: Identifier[31,37] name="events"
                    property: Identifier[38,42] name="push"
                  arguments: Literal[43,52] value="valueOf" raw="'valueOf'"
              body[1]: ReturnStatement[54,62]
                argument: Literal[61,62] value=1 raw="1"
  body[2]: SwitchStatement[65,144]
    discriminant: Literal[72,76] value=true raw="true"
    cases[0]: SwitchCase[78,113]
      test: BinaryExpression[83,87] operator="=="
        left: Identifier[83,84] name="i"
        right: Literal[86,87] value=3 raw="3"
      consequent[0]: ExpressionStatement[88,107]
        expression: CallExpression[88,106]
          callee: MemberExpression[88,99]
            object: Identifier[88,94] name="events"
            property: Identifier[95,99] name="push"
          arguments: Literal[100,105] value="bad" raw="'bad'"
      consequent[1]: BreakStatement[107,113]
    cases[1]: SwitchCase[113,143]
      test: BinaryExpression[118,122] operator="=="
        left: Identifier[118,119] name="i"
        right: Literal[121,122] value=1 raw="1"
      consequent: ExpressionStatement[123,143]
        expression: CallExpression[123,143]
          callee: MemberExpression[123,134]
            object: Identifier[123,129] name="events"
            property: Identifier[130,134] name="push"
          arguments: Literal[135,142] value="match" raw="'match'"
  body[3]: ExpressionStatement[144,174]
    expression: CallExpression[144,173]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: CallExpression[156,172]
        callee: MemberExpression[156,167]
          object: Identifier[156,162] name="events"
          property: Identifier[163,167] name="join"
        arguments: Literal[168,171] value="|" raw="'|'"
```

## prints {"mode":"beautify"}: code

```
let events = [];
let i =
  {
    valueOf() {
      events.push("valueOf");
      return 1;
    }
  };
switch (true) {
  case i == 3:
  events.push("bad");
  break;
  case i == 1:
  events.push("match");
}
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
let events=[];let i={valueOf(){events.push("valueOf");return 1}};switch(true){case i==3:events.push("bad");break;case i==1:events.push("match")}console.log(events.join("|"));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false,"module":false,"sourceType":"script"}: code

```
let events=[],i={valueOf:()=>(events.push(`valueOf`),1)};switch(!0){case i==3:events.push(`bad`);break;case i==1:events.push(`match`)}console.log(events.join(`|`));
```

## prints {"mode":"copy"}: code

```
let events=[];let i={valueOf(){events.push('valueOf');return 1}};switch(true){case i==3:events.push('bad');break;case i==1:events.push('match')}console.log(events.join('|'));

```
