## tokenizes: tokens

```
name[9,15] .[15,16] name[16,18] =[19,20] name[21,22] =>[23,25] name[26,27] const[37,42] name[43,46] =[47,48] ([49,50] {[50,51] name[51,54] }[54,55] )[55,56] =>[57,59] name[60,62] ([62,63] name[63,66] )[66,67] ;[67,68] name[78,85] .[85,86] name[86,89] ([89,90] name[90,93] ([93,94] {[94,95] name[95,98] :[98,99] string[100,106|101,105]="PASS" }[106,107] )[107,108] )[108,109] ;[109,110] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: ExpressionStatement[9,27]
    expression: AssignmentExpression[9,27] operator="="
      left: MemberExpression[9,18]
        object: Identifier[9,15] name="global"
        property: Identifier[16,18] name="id"
      right: ArrowFunctionExpression[21,27] expression
        params: Identifier[21,22] name="x"
        body: Identifier[26,27] name="x"
  body[1]: VariableDeclaration[37,68] kind="const"
    declarations: VariableDeclarator[43,67]
      id: Identifier[43,46] name="foo"
      init: ArrowFunctionExpression[49,67] expression
        params: ObjectPattern[50,55]
          properties: Property[51,54] shorthand kind="init"
            key: Identifier[51,54] name="bar"
            value: Identifier[51,54] name="bar"
        body: CallExpression[60,67]
          callee: Identifier[60,62] name="id"
          arguments: Identifier[63,66] name="bar"
  body[2]: ExpressionStatement[78,110]
    expression: CallExpression[78,109]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments: CallExpression[90,108]
        callee: Identifier[90,93] name="foo"
        arguments: ObjectExpression[94,107]
          properties: Property[95,106] kind="init"
            key: Identifier[95,98] name="bar"
            value: Literal[100,106] value="PASS" raw="'PASS'"
```

## prints {"mode":"beautify"}: code

```
global.id = (x) => x;

const foo = ({ bar }) => id(bar);

console.log(foo({ bar: "PASS" }));
```

## prints {"mode":"minify"}: code

```
global.id=x=>x;const foo=({bar})=>id(bar);console.log(foo({bar:"PASS"}));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
global.id=o=>o;const foo=({bar:o})=>id(o);console.log(foo({bar:`PASS`}));
```

## prints {"mode":"copy"}: code

```

        global.id = x => x

        const foo = ({bar}) => id(bar);

        console.log(foo({bar: 'PASS'}));
    
```
