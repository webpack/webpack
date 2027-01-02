## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,12] ;[12,13] name[14,17] {[18,19] [[20,21] num[21,22] +/-[23,24] name[25,29] ][29,30] :[30,31] name[32,37] }[38,39] =[40,41] {[42,43] [[44,45] num[45,46] +/-[47,48] num[49,50] ][50,51] :[51,52] num[53,55] }[56,57] ;[57,58] name[59,66] .[66,67] name[67,70] ([70,71] name[71,76] )[76,77] ;[77,78] name[79,82] name[83,89] ;[89,90] name[91,94] name[95,101] =[102,103] num[104,105] ;[105,106] ([107,108] {[108,109] [[110,111] ([111,112] num[112,113] +/-[114,115] num[116,117] )[117,118] +/-[119,120] name[121,127] ][127,128] :[128,129] name[130,136] }[137,138] =[139,140] {[141,142] [[143,144] num[144,145] +/-[146,147] num[148,149] ][149,150] :[150,151] num[152,154] }[155,156] )[156,157] ;[157,158] name[159,166] .[166,167] name[167,170] ([170,171] name[171,177] )[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,8] name="four"
      init: Literal[11,12] value=4 raw="4"
  body[1]: VariableDeclaration[14,58] kind="let"
    declarations: VariableDeclarator[18,57]
      id: ObjectPattern[18,39]
        properties: Property[20,37] computed kind="init"
          key: BinaryExpression[21,29] operator="-"
            left: Literal[21,22] value=7 raw="7"
            right: Identifier[25,29] name="four"
          value: Identifier[32,37] name="value"
      init: ObjectExpression[42,57]
        properties: Property[44,55] computed kind="init"
          key: BinaryExpression[45,50] operator="+"
            left: Literal[45,46] value=1 raw="1"
            right: Literal[49,50] value=2 raw="2"
          value: Literal[53,55] value=42 raw="42"
  body[2]: ExpressionStatement[59,78]
    expression: CallExpression[59,77]
      callee: MemberExpression[59,70]
        object: Identifier[59,66] name="console"
        property: Identifier[67,70] name="log"
      arguments: Identifier[71,76] name="value"
  body[3]: VariableDeclaration[79,90] kind="let"
    declarations: VariableDeclarator[83,89]
      id: Identifier[83,89] name="target"
  body[4]: VariableDeclaration[91,106] kind="let"
    declarations: VariableDeclarator[95,105]
      id: Identifier[95,101] name="second"
      init: Literal[104,105] value=4 raw="4"
  body[5]: ExpressionStatement[107,158]
    expression: AssignmentExpression[108,156] operator="="
      left: ObjectPattern[108,138]
        properties: Property[110,136] computed kind="init"
          key: BinaryExpression[111,127] operator="-"
            left: BinaryExpression[112,117] operator="+"
              left: Literal[112,113] value=5 raw="5"
              right: Literal[116,117] value=2 raw="2"
            right: Identifier[121,127] name="second"
          value: Identifier[130,136] name="target"
      right: ObjectExpression[141,156]
        properties: Property[143,154] computed kind="init"
          key: BinaryExpression[144,149] operator="+"
            left: Literal[144,145] value=1 raw="1"
            right: Literal[148,149] value=2 raw="2"
          value: Literal[152,154] value=43 raw="43"
  body[6]: ExpressionStatement[159,179]
    expression: CallExpression[159,178]
      callee: MemberExpression[159,170]
        object: Identifier[159,166] name="console"
        property: Identifier[167,170] name="log"
      arguments: Identifier[171,177] name="target"
```

## prints {"mode":"beautify"}: code

```
let four = 4;
let { [7 - four]: value } = { [1 + 2]: 42 };
console.log(value);
let target;
let second = 4;
({ [5 + 2 - second]: target } = { [1 + 2]: 43 });
console.log(target);
```

## prints {"mode":"minify"}: code

```
let four=4;let{[7-four]:value}={[1+2]:42};console.log(value);let target;let second=4;({[5+2-second]:target}={[1+2]:43});console.log(target);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
let four=4,{3:value}={3:42};console.log(value);let target,second=4;({3:target}={3:43}),console.log(target);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":true}: code

```
let four=4,{3:value}={3:42};console.log(value);let target,second=4;({3:target}={3:43}),console.log(target);
```

## prints {"mode":"copy"}: code

```
let four = 4;
let { [7 - four]: value } = { [1 + 2]: 42 };
console.log(value);
let target;
let second = 4;
({ [(5 + 2) - second]: target } = { [1 + 2]: 43 });
console.log(target);

```
