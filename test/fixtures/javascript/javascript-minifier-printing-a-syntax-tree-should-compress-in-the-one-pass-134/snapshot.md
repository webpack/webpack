## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] if[7,9] ([10,11] name[11,12] ==/!=/===/!==[13,16] num[17,18] )[18,19] name[20,21] =[22,23] string[24,27|25,26]="x" ;[27,28] else[29,33] name[34,35] =[36,37] string[38,41|39,40]="y" ;[41,42] function[43,51] name[52,53] ([53,54] name[54,55] )[55,56] {[57,58] if[59,61] ([62,63] name[63,64] )[64,65] name[66,67] =[68,69] num[70,71] ;[71,72] else[73,77] name[78,79] =[80,81] num[82,83] ;[83,84] name[85,86] :[86,87] {[88,89] for[90,93] ([94,95] ;[95,96] ;[96,97] )[97,98] {[99,100] if[101,103] ([104,105] name[105,106] )[106,107] break[108,113] name[114,115] ;[115,116] if[117,119] ([120,121] !/~[121,122] name[122,123] )[123,124] break[125,130] name[131,132] ;[132,133] name[134,135] ([135,136] )[136,137] }[138,139] }[140,141] }[142,143] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="t"
  body[1]: IfStatement[7,42]
    test: BinaryExpression[11,18] operator="==="
      left: Identifier[11,12] name="a"
      right: Literal[17,18] value=1 raw="1"
    consequent: ExpressionStatement[20,28]
      expression: AssignmentExpression[20,27] operator="="
        left: Identifier[20,21] name="t"
        right: Literal[24,27] value="x" raw="\"x\""
    alternate: ExpressionStatement[34,42]
      expression: AssignmentExpression[34,41] operator="="
        left: Identifier[34,35] name="t"
        right: Literal[38,41] value="y" raw="\"y\""
  body[2]: FunctionDeclaration[43,143]
    id: Identifier[52,53] name="f"
    params: Identifier[54,55] name="a"
    body: BlockStatement[57,143]
      body[0]: IfStatement[59,84]
        test: Identifier[63,64] name="a"
        consequent: ExpressionStatement[66,72]
          expression: AssignmentExpression[66,71] operator="="
            left: Identifier[66,67] name="X"
            right: Literal[70,71] value=1 raw="1"
        alternate: ExpressionStatement[78,84]
          expression: AssignmentExpression[78,83] operator="="
            left: Identifier[78,79] name="X"
            right: Literal[82,83] value=2 raw="2"
      body[1]: LabeledStatement[85,141]
        label: Identifier[85,86] name="l"
        body: BlockStatement[88,141]
          body: ForStatement[90,139]
            body: BlockStatement[99,139]
              body[0]: IfStatement[101,116]
                test: Identifier[105,106] name="a"
                consequent: BreakStatement[108,116]
                  label: Identifier[114,115] name="l"
              body[1]: IfStatement[117,133]
                test: UnaryExpression[121,123] prefix operator="!"
                  argument: Identifier[122,123] name="a"
                consequent: BreakStatement[125,133]
                  label: Identifier[131,132] name="l"
              body[2]: ExpressionStatement[134,137]
                expression: CallExpression[134,137]
                  callee: Identifier[134,135] name="g"
```

## prints {"mode":"beautify"}: code

```
var t;
if (a === 1) t = "x"; else t = "y";
function f(a) {
  if (a) X = 1; else X = 2;
  l: {
    for (;;) {
      if (a) break l;
      if (!a) break l;
      g();
    }
  }
}
```

## prints {"mode":"minify"}: code

```
var t;if(a===1)t="x";else t="y";function f(a){if(a)X=1;else X=2;l:{for(;;){if(a)break l;if(!a)break l;g()}}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var t=a===1?"x":"y";function f(a){X=a?1:2;a:for(;;){if(a||!a)break a;g()}}
```

## prints {"mode":"copy"}: code

```
var t; if (a === 1) t = "x"; else t = "y"; function f(a) { if (a) X = 1; else X = 2; l: { for (;;) { if (a) break l; if (!a) break l; g() } } }
```
