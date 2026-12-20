## tokenizes: tokens

```
name[0,1] ([1,2] typeof[2,8] name[9,10] ==/!=/===/!==[11,14] string[15,26|16,25]="undefined" ,[26,27] string[28,39|29,38]="undefined" ==/!=/===/!==[40,42] typeof[43,49] name[50,51] ,[51,52] typeof[53,59] name[60,61] ==/!=/===/!==[62,64] string[65,73|66,72]="object" )[73,74] ;[74,75] do[76,78] name[79,80] ([80,81] )[81,82] ;[82,83] while[84,89] ([90,91] name[91,92] )[92,93] ;[93,94] function[95,103] name[104,105] ([105,106] name[106,107] )[107,108] {[108,109] name[110,113] name[114,115] =[116,117] new[118,121] name[122,125] ([125,126] name[126,127] )[127,128] ;[128,129] return[130,136] name[137,138] }[139,140] function[141,149] name[150,151] ([151,152] )[152,153] {[153,154] name[155,158] name[159,160] =[161,162] new[163,166] name[167,168] ;[168,169] return[170,176] name[177,178] ([178,179] )[179,180] }[181,182] end=182
```

## parses: tree

```
Program[0,182] sourceType="module"
  body[0]: ExpressionStatement[0,75]
    expression: CallExpression[0,74]
      callee: Identifier[0,1] name="g"
      arguments[0]: BinaryExpression[2,26] operator="!=="
        left: UnaryExpression[2,10] prefix operator="typeof"
          argument: Identifier[9,10] name="a"
        right: Literal[15,26] value="undefined" raw="\"undefined\""
      arguments[1]: BinaryExpression[28,51] operator="=="
        left: Literal[28,39] value="undefined" raw="\"undefined\""
        right: UnaryExpression[43,51] prefix operator="typeof"
          argument: Identifier[50,51] name="b"
      arguments[2]: BinaryExpression[53,73] operator="!="
        left: UnaryExpression[53,61] prefix operator="typeof"
          argument: Identifier[60,61] name="d"
        right: Literal[65,73] value="object" raw="\"object\""
  body[1]: DoWhileStatement[76,94]
    body: ExpressionStatement[79,83]
      expression: CallExpression[79,82]
        callee: Identifier[79,80] name="e"
    test: Identifier[91,92] name="a"
  body[2]: FunctionDeclaration[95,140]
    id: Identifier[104,105] name="f"
    params: Identifier[106,107] name="e"
    body: BlockStatement[108,140]
      body[0]: VariableDeclaration[110,129] kind="let"
        declarations: VariableDeclarator[114,128]
          id: Identifier[114,115] name="o"
          init: NewExpression[118,128]
            callee: Identifier[122,125] name="Set"
            arguments: Identifier[126,127] name="e"
      body[1]: ReturnStatement[130,138]
        argument: Identifier[137,138] name="o"
  body[3]: FunctionDeclaration[141,182]
    id: Identifier[150,151] name="k"
    body: BlockStatement[153,182]
      body[0]: VariableDeclaration[155,169] kind="let"
        declarations: VariableDeclarator[159,168]
          id: Identifier[159,160] name="o"
          init: NewExpression[163,168]
            callee: Identifier[167,168] name="X"
      body[1]: ReturnStatement[170,180]
        argument: CallExpression[177,180]
          callee: Identifier[177,178] name="o"
```

## prints {"mode":"beautify"}: code

```
g(typeof a !== "undefined", "undefined" == typeof b, typeof d != "object");
do {
  e();
} while (a);
function f(e) {
  let o = new Set(e);
  return o;
}
function k() {
  let o = new X();
  return o();
}
```

## prints {"mode":"minify"}: code

```
g(typeof a!=="undefined","undefined"==typeof b,typeof d!="object");do{e()}while(a);function f(e){let o=new Set(e);return o}function k(){let o=new X;return o()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(typeof a<"u",typeof b>"u","object"!=typeof d);do{e()}while(a);function f(e){return new Set(e)}function k(){return(new X)()}
```

## prints {"mode":"copy"}: code

```
g(typeof a !== "undefined", "undefined" == typeof b, typeof d != "object"); do e(); while (a); function f(e){ let o = new Set(e); return o } function k(){ let o = new X; return o() }
```
