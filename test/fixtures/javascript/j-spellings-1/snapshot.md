## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] string[8,14|9,13]="PASS" ;[14,15] if[16,18] ([19,20] typeof[20,26] name[27,28] ==/!=/===/!==[29,31] string[32,43|33,42]="undefined" )[43,44] name[45,52] .[52,53] name[53,56] ([56,57] name[57,58] )[58,59] ;[59,60] if[61,63] ([64,65] typeof[65,71] name[72,73] ==/!=/===/!==[74,76] string[77,88|78,87]="undefined" )[88,89] name[90,97] .[97,98] name[98,101] ([101,102] name[102,103] )[103,104] ;[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="s"
      init: Literal[8,14] value="PASS" raw="\"PASS\""
  body[1]: IfStatement[16,60]
    test: BinaryExpression[20,43] operator="=="
      left: UnaryExpression[20,28] prefix operator="typeof"
        argument: Identifier[27,28] name="x"
      right: Literal[32,43] value="undefined" raw="\"undefined\""
    consequent: ExpressionStatement[45,60]
      expression: CallExpression[45,59]
        callee: MemberExpression[45,56]
          object: Identifier[45,52] name="console"
          property: Identifier[53,56] name="log"
        arguments: Identifier[57,58] name="s"
  body[2]: IfStatement[61,105]
    test: BinaryExpression[65,88] operator="!="
      left: UnaryExpression[65,73] prefix operator="typeof"
        argument: Identifier[72,73] name="y"
      right: Literal[77,88] value="undefined" raw="\"undefined\""
    consequent: ExpressionStatement[90,105]
      expression: CallExpression[90,104]
        callee: MemberExpression[90,101]
          object: Identifier[90,97] name="console"
          property: Identifier[98,101] name="log"
        arguments: Identifier[102,103] name="y"
```

## prints {"mode":"beautify"}: code

```
let s = "PASS";
if (typeof x == "undefined") console.log(s);
if (typeof y != "undefined") console.log(y);
```

## prints {"mode":"minify"}: code

```
let s="PASS";if(typeof x=="undefined")console.log(s);if(typeof y!="undefined")console.log(y);
```

## prints {"mode":"minify","compress":{},"ecma":2020}: code

```
let s=`PASS`;typeof x>`u`&&console.log(s),typeof y<`u`&&console.log(y);
```

## prints {"mode":"copy"}: code

```
let s = "PASS";
if (typeof x == "undefined") console.log(s);
if (typeof y != "undefined") console.log(y);

```
