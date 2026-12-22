## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] name[10,16] ;[16,17] name[17,23] =[23,24] {[24,25] name[25,34] :[34,35] num[35,36] ,[36,37] name[37,46] :[46,47] num[47,48] }[48,49] ;[49,50] name[50,57] .[57,58] name[58,61] ([61,62] name[62,68] .[68,69] name[69,78] )[78,79] ;[79,80] name[80,87] .[87,88] name[88,91] ([91,92] name[92,98] .[98,99] name[99,108] )[108,109] ;[109,110] name[110,116] =[116,117] name[117,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,9] name="saved"
      init: Identifier[10,16] name="Number"
  body[1]: ExpressionStatement[17,50]
    expression: AssignmentExpression[17,49] operator="="
      left: Identifier[17,23] name="Number"
      right: ObjectExpression[24,49]
        properties[0]: Property[25,36] kind="init"
          key: Identifier[25,34] name="MAX_VALUE"
          value: Literal[35,36] value=9 raw="9"
        properties[1]: Property[37,48] kind="init"
          key: Identifier[37,46] name="MIN_VALUE"
          value: Literal[47,48] value=2 raw="2"
  body[2]: ExpressionStatement[50,80]
    expression: CallExpression[50,79]
      callee: MemberExpression[50,61]
        object: Identifier[50,57] name="console"
        property: Identifier[58,61] name="log"
      arguments: MemberExpression[62,78]
        object: Identifier[62,68] name="Number"
        property: Identifier[69,78] name="MAX_VALUE"
  body[3]: ExpressionStatement[80,110]
    expression: CallExpression[80,109]
      callee: MemberExpression[80,91]
        object: Identifier[80,87] name="console"
        property: Identifier[88,91] name="log"
      arguments: MemberExpression[92,108]
        object: Identifier[92,98] name="Number"
        property: Identifier[99,108] name="MIN_VALUE"
  body[4]: ExpressionStatement[110,123]
    expression: AssignmentExpression[110,122] operator="="
      left: Identifier[110,116] name="Number"
      right: Identifier[117,122] name="saved"
```

## prints {"mode":"beautify"}: code

```
var saved = Number;
Number = { MAX_VALUE: 9, MIN_VALUE: 2 };
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
Number = saved;
```

## prints {"mode":"minify"}: code

```
var saved=Number;Number={MAX_VALUE:9,MIN_VALUE:2};console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);Number=saved;
```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020}: code

```
var saved=Number;Number={MAX_VALUE:9,MIN_VALUE:2},console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),Number=saved;
```

## prints {"mode":"copy"}: code

```
var saved=Number;Number={MAX_VALUE:9,MIN_VALUE:2};console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);Number=saved;

```

## prints {"mode":"minify","compress":{"inline":false},"mangle":false,"ecma":2020,"format":{"comments":"all","ecma":2020}}: code

```
var saved=Number;Number={MAX_VALUE:9,MIN_VALUE:2},console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),Number=saved;
```
