## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] string[8,58|9,57]="PAYLOADpayload0123456789PAYLOADpayload0123456789" ;[58,59] const[60,65] name[66,71] =[72,73] string[74,81|75,80]="other" ;[81,82] export[83,89] const[90,95] name[96,97] =[98,99] ([100,101] )[101,102] =>[103,105] name[106,107] +/-[108,109] name[110,115] ;[115,116] export[117,123] const[124,129] name[130,131] =[132,133] name[134,141] .[141,142] name[142,145] ([145,146] name[146,147] )[147,148] ;[148,149] name[150,151] =[152,153] string[154,163|155,162]="changed" ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
  body[0]: VariableDeclaration[0,59] kind="let"
    declarations: VariableDeclarator[4,58]
      id: Identifier[4,5] name="p"
      init: Literal[8,58] value="PAYLOADpayload0123456789PAYLOADpayload0123456789" raw="\"PAYLOADpayload0123456789PAYLOADpayload0123456789\""
  body[1]: VariableDeclaration[60,82] kind="const"
    declarations: VariableDeclarator[66,81]
      id: Identifier[66,71] name="other"
      init: Literal[74,81] value="other" raw="\"other\""
  body[2]: ExportNamedDeclaration[83,116]
    declaration: VariableDeclaration[90,116] kind="const"
      declarations: VariableDeclarator[96,115]
        id: Identifier[96,97] name="a"
        init: ArrowFunctionExpression[100,115] expression
          body: BinaryExpression[106,115] operator="+"
            left: Identifier[106,107] name="p"
            right: Identifier[110,115] name="other"
  body[3]: ExportNamedDeclaration[117,149]
    declaration: VariableDeclaration[124,149] kind="const"
      declarations: VariableDeclarator[130,148]
        id: Identifier[130,131] name="b"
        init: CallExpression[134,148]
          callee: MemberExpression[134,145]
            object: Identifier[134,141] name="console"
            property: Identifier[142,145] name="log"
          arguments: Identifier[146,147] name="p"
  body[4]: ExpressionStatement[150,164]
    expression: AssignmentExpression[150,163] operator="="
      left: Identifier[150,151] name="p"
      right: Literal[154,163] value="changed" raw="\"changed\""
```

## prints {"mode":"beautify"}: code

```
let p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
const other = "other";
export const a = () => p + other;
export const b = console.log(p);
p = "changed";
```

## prints {"mode":"minify"}: code

```
let p="PAYLOADpayload0123456789PAYLOADpayload0123456789";const other="other";export const a=()=>p+other;export const b=console.log(p);p="changed";
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"ecma":2020}: code

```
let o=`PAYLOADpayload0123456789PAYLOADpayload0123456789`;export const a=()=>o+`other`;export const b=console.log(o);o=`changed`;
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":true,"ecma":2020}: code

```
let p="PAYLOADpayload0123456789PAYLOADpayload0123456789";const other="other";export const a=()=>p+other;export const b=console.log(p);p="changed";
```

## prints {"mode":"copy"}: code

```
let p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
const other = "other";
export const a = () => p + other;
export const b = console.log(p);
p = "changed";

```
