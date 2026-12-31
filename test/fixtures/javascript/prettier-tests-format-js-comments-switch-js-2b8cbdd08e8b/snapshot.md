## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,12] &&[13,15] name[16,20] .[20,21] name[21,25] )[25,26] {[27,28] case[31,35] string[36,46|37,45]="Property" :[46,47] case[50,54] string[55,73|56,72]="MethodDefinition" :[73,74] name[79,83] =[84,85] name[86,90] .[90,91] name[91,94] ;[94,95] break[100,105] ;[105,106] case[110,114] string[115,133|116,132]="MemberExpression" :[133,134] name[139,143] =[144,145] name[146,150] .[150,151] name[151,159] ;[159,160] break[165,170] ;[170,171] comment[175,188|177,188|175,177]// }[189,190] switch[192,198] ([199,200] name[200,203] )[203,204] {[205,206] case[209,213] string[214,219|215,218]="bar" :[219,220] name[225,232] ([232,233] )[233,234] comment[238,251|240,251|238,240]// }[252,253] switch[255,261] ([262,263] name[263,266] )[266,267] {[268,269] case[272,276] string[277,282|278,281]="bar" :[282,283] comment[284,293|286,293|284,286]// name[298,305] ([305,306] )[306,307] ;[307,308] comment[309,318|311,318|309,311]// case[322,326] string[327,332|328,331]="baz" :[332,333] name[338,350] ([350,351] )[351,352] ;[352,353] comment[354,363|356,363|354,356]// }[365,366] switch[368,374] ([375,376] name[376,379] )[379,380] {[381,382] case[385,389] string[390,395|391,394]="bar" :[395,396] {[397,398] name[403,410] ([410,411] )[411,412] ;[412,413] }[416,417] comment[418,427|420,427|418,420]// case[431,435] string[436,441|437,440]="baz" :[441,442] {[443,444] name[449,456] ([456,457] )[457,458] ;[458,459] }[462,463] comment[464,473|466,473|464,466]// }[474,475] end=476
```

## parses: tree

```
Program[0,476] sourceType="module"
  body[0]: SwitchStatement[0,190]
    discriminant: LogicalExpression[8,25] operator="&&"
      left: Identifier[8,12] name="node"
      right: MemberExpression[16,25]
        object: Identifier[16,20] name="node"
        property: Identifier[21,25] name="type"
    cases[0]: SwitchCase[31,47]
      test: Literal[36,46] value="Property" raw="\"Property\""
    cases[1]: SwitchCase[50,106]
      test: Literal[55,73] value="MethodDefinition" raw="\"MethodDefinition\""
      consequent[0]: ExpressionStatement[79,95]
        expression: AssignmentExpression[79,94] operator="="
          left: Identifier[79,83] name="prop"
          right: MemberExpression[86,94]
            object: Identifier[86,90] name="node"
            property: Identifier[91,94] name="key"
      consequent[1]: BreakStatement[100,106]
    cases[2]: SwitchCase[110,171]
      test: Literal[115,133] value="MemberExpression" raw="\"MemberExpression\""
      consequent[0]: ExpressionStatement[139,160]
        expression: AssignmentExpression[139,159] operator="="
          left: Identifier[139,143] name="prop"
          right: MemberExpression[146,159]
            object: Identifier[146,150] name="node"
            property: Identifier[151,159] name="property"
      consequent[1]: BreakStatement[165,171]
  body[1]: SwitchStatement[192,253]
    discriminant: Identifier[200,203] name="foo"
    cases: SwitchCase[209,234]
      test: Literal[214,219] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[225,234]
        expression: CallExpression[225,234]
          callee: Identifier[225,232] name="doThing"
  body[2]: SwitchStatement[255,366]
    discriminant: Identifier[263,266] name="foo"
    cases[0]: SwitchCase[272,308]
      test: Literal[277,282] value="bar" raw="\"bar\""
      consequent: ExpressionStatement[298,308]
        expression: CallExpression[298,307]
          callee: Identifier[298,305] name="doThing"
    cases[1]: SwitchCase[322,353]
      test: Literal[327,332] value="baz" raw="\"baz\""
      consequent: ExpressionStatement[338,353]
        expression: CallExpression[338,352]
          callee: Identifier[338,350] name="doOtherThing"
  body[3]: SwitchStatement[368,475]
    discriminant: Identifier[376,379] name="foo"
    cases[0]: SwitchCase[385,417]
      test: Literal[390,395] value="bar" raw="\"bar\""
      consequent: BlockStatement[397,417]
        body: ExpressionStatement[403,413]
          expression: CallExpression[403,412]
            callee: Identifier[403,410] name="doThing"
    cases[1]: SwitchCase[431,463]
      test: Literal[436,441] value="baz" raw="\"baz\""
      consequent: BlockStatement[443,463]
        body: ExpressionStatement[449,459]
          expression: CallExpression[449,458]
            callee: Identifier[449,456] name="doThing"
```

## prints {"mode":"beautify"}: code

```
switch (node && node.type) {
  case "Property":
  case "MethodDefinition":
    prop = node.key;
    break;
  case "MemberExpression":
    prop = node.property;
    break;
}

switch (foo) {
  case "bar":
    doThing();
}

switch (foo) {
  case "bar":
    doThing();
  case "baz":
    doOtherThing();
}

switch (foo) {
  case "bar": {
    doThing();
  }
  case "baz": {
    doThing();
  }
}
```

## prints {"mode":"minify"}: code

```
switch(node&&node.type){case"Property":case"MethodDefinition":prop=node.key;break;case"MemberExpression":prop=node.property;break}switch(foo){case"bar":doThing()}switch(foo){case"bar":doThing();case"baz":doOtherThing()}switch(foo){case"bar":{doThing()}case"baz":{doThing()}}
```

## prints {"mode":"copy"}: code

```
switch (node && node.type) {
  case "Property":
  case "MethodDefinition":
    prop = node.key;
    break;

  case "MemberExpression":
    prop = node.property;
    break;

  // no default
}

switch (foo) {
  case "bar":
    doThing()

  // no default
}

switch (foo) {
  case "bar": //comment
    doThing(); //comment

  case "baz":
    doOtherThing(); //comment

}

switch (foo) {
  case "bar": {
    doThing();
  } //comment

  case "baz": {
    doThing();
  } //comment
}

```
