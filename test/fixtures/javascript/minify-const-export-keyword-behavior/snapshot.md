## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,60|11,59]="PAYLOADpayload0123456789PAYLOADpayload0123456789" ;[60,61] export[62,68] const[69,74] name[75,76] =[77,78] name[79,86] .[86,87] name[87,90] ([90,91] name[91,92] )[92,93] ;[93,94] export[95,101] const[102,107] name[108,109] =[110,111] string[112,115|113,114]="y" +/-[116,117] name[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,60]
      id: Identifier[6,7] name="p"
      init: Literal[10,60] value="PAYLOADpayload0123456789PAYLOADpayload0123456789" raw="\"PAYLOADpayload0123456789PAYLOADpayload0123456789\""
  body[1]: ExportNamedDeclaration[62,94]
    declaration: VariableDeclaration[69,94] kind="const"
      declarations: VariableDeclarator[75,93]
        id: Identifier[75,76] name="a"
        init: CallExpression[79,93]
          callee: MemberExpression[79,90]
            object: Identifier[79,86] name="console"
            property: Identifier[87,90] name="log"
          arguments: Identifier[91,92] name="p"
  body[2]: ExportNamedDeclaration[95,120]
    declaration: VariableDeclaration[102,120] kind="const"
      declarations: VariableDeclarator[108,119]
        id: Identifier[108,109] name="b"
        init: BinaryExpression[112,119] operator="+"
          left: Literal[112,115] value="y" raw="\"y\""
          right: Identifier[118,119] name="p"
```

## prints {"mode":"beautify"}: code

```
const p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
export const a = console.log(p);
export const b = "y" + p;
```

## prints {"mode":"minify"}: code

```
const p="PAYLOADpayload0123456789PAYLOADpayload0123456789";export const a=console.log(p);export const b="y"+p;
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"ecma":2020}: code

```
const o=`PAYLOADpayload0123456789PAYLOADpayload0123456789`;export const a=console.log(o);export const b=`y`+o;
```

## prints {"mode":"copy"}: code

```
const p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
export const a = console.log(p);
export const b = "y" + p;

```
