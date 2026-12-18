## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] string[10,60|11,59]="PAYLOADpayload0123456789PAYLOADpayload0123456789" ;[60,61] export[62,68] const[69,74] name[75,76] =[77,78] name[79,83] ([83,84] name[84,85] )[85,86] ;[86,87] export[88,94] const[95,100] name[101,102] =[103,104] string[105,108|106,107]="y" +/-[109,110] name[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[0,61] kind="const"
    declarations: VariableDeclarator[6,60]
      id: Identifier[6,7] name="p"
      init: Literal[10,60] value="PAYLOADpayload0123456789PAYLOADpayload0123456789" raw="\"PAYLOADpayload0123456789PAYLOADpayload0123456789\""
  body[1]: ExportNamedDeclaration[62,87]
    declaration: VariableDeclaration[69,87] kind="const"
      declarations: VariableDeclarator[75,86]
        id: Identifier[75,76] name="a"
        init: CallExpression[79,86]
          callee: Identifier[79,83] name="atob"
          arguments: Identifier[84,85] name="p"
  body[2]: ExportNamedDeclaration[88,113]
    declaration: VariableDeclaration[95,113] kind="const"
      declarations: VariableDeclarator[101,112]
        id: Identifier[101,102] name="b"
        init: BinaryExpression[105,112] operator="+"
          left: Literal[105,108] value="y" raw="\"y\""
          right: Identifier[111,112] name="p"
```

## prints {"mode":"beautify"}: code

```
const p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
export const a = atob(p);
export const b = "y" + p;
```

## prints {"mode":"minify"}: code

```
const p="PAYLOADpayload0123456789PAYLOADpayload0123456789";export const a=atob(p);export const b="y"+p;
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"ecma":2020}: code

```
const o=`PAYLOADpayload0123456789PAYLOADpayload0123456789`;export const a=atob(o);export const b=`y`+o;
```

## prints {"mode":"copy"}: code

```
const p = "PAYLOADpayload0123456789PAYLOADpayload0123456789";
export const a = atob(p);
export const b = "y" + p;

```
